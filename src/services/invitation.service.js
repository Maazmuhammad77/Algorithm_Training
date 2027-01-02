import crypto from 'node:crypto';
import db from '../models/index.js';
import env from '../config/env.js';
import { HttpError } from '../utils/httpError.js';
import { normalizeEmail, isValidEmail } from '../utils/validators.js';
import { sendInvitationEmail } from './email.service.js';

// Business rules (docs/business-rules.md §3, docs/database-design.md §3.2):
// - Owner can invite Admins, Managers, Trainees.
// - Admin can invite Managers and Trainees.
// - Manager can invite Trainees.
// - Invitation role can never be OWNER.
export const INVITE_ROLE_PERMISSIONS = Object.freeze({
  OWNER: Object.freeze(['ADMIN', 'MANAGER', 'TRAINEE']),
  ADMIN: Object.freeze(['MANAGER', 'TRAINEE']),
  MANAGER: Object.freeze(['TRAINEE']),
});

export const INVITATION_ROLES = Object.freeze(['ADMIN', 'MANAGER', 'TRAINEE']);

export function canInviteRole(inviterRole, targetRole) {
  const allowed = INVITE_ROLE_PERMISSIONS[inviterRole] || [];
  return allowed.includes(targetRole);
}

export function generateInvitationToken() {
  return crypto.randomBytes(32).toString('hex');
}

export function hashInvitationToken(token) {
  return crypto.createHash('sha256').update(String(token)).digest('hex');
}

export function serializeInvitation(invitation) {
  return {
    id: invitation.id,
    email: invitation.email,
    role: invitation.role,
    status: invitation.status,
    invitedById: invitation.invitedById,
    expiresAt: invitation.expiresAt,
    acceptedAt: invitation.acceptedAt,
    createdAt: invitation.createdAt,
    updatedAt: invitation.updatedAt,
  };
}

/**
 * Checks whether an invitation can still be used.
 * Marks a PENDING invitation as EXPIRED when its expiry date has passed.
 * Returns an HttpError when unusable, or null when usable.
 */
export async function checkInvitationUsable(invitation, options = {}) {
  const now = Date.now();

  if (invitation.status === 'PENDING' && new Date(invitation.expiresAt).getTime() <= now) {
    invitation.status = 'EXPIRED';
    await invitation.save(options);
    return new HttpError(400, 'Invitation has expired');
  }

  switch (invitation.status) {
    case 'PENDING':
      return null;
    case 'ACCEPTED':
      return new HttpError(400, 'Invitation has already been used');
    case 'EXPIRED':
      return new HttpError(400, 'Invitation has expired');
    case 'REVOKED':
      return new HttpError(400, 'Invitation has been revoked');
    default:
      return new HttpError(400, 'Invitation is no longer valid');
  }
}

export async function createInvitation({ inviter, email, role, expiresAt }) {
  if (!inviter || !inviter.isActive) {
    throw new HttpError(403, 'An active organization member is required to create invitations');
  }

  if (!isValidEmail(email)) {
    throw new HttpError(400, 'A valid email address is required');
  }
  const normalizedEmail = normalizeEmail(email);

  const inviteRole = typeof role === 'string' ? role.trim().toUpperCase() : '';
  if (!INVITATION_ROLES.includes(inviteRole)) {
    throw new HttpError(400, 'Role must be one of: ADMIN, MANAGER, TRAINEE');
  }

  if (!canInviteRole(inviter.role, inviteRole)) {
    throw new HttpError(403, `Users with role ${inviter.role} cannot invite ${inviteRole}`);
  }

  let expiry;
  if (expiresAt !== undefined && expiresAt !== null && expiresAt !== '') {
    expiry = new Date(expiresAt);
    if (Number.isNaN(expiry.getTime())) {
      throw new HttpError(400, 'expiresAt must be a valid date');
    }
    if (expiry.getTime() <= Date.now()) {
      throw new HttpError(400, 'expiresAt must be in the future');
    }
  } else {
    expiry = new Date(Date.now() + env.invitation.ttlHours * 60 * 60 * 1000);
  }

  const existingUser = await db.User.findOne({ where: { email: normalizedEmail } });
  if (existingUser) {
    throw new HttpError(409, 'A user with this email already exists');
  }

  const token = generateInvitationToken();
  const tokenHash = hashInvitationToken(token);

  let invitation;
  // Invitation is persisted only if the invitation email is sent successfully.
  await db.sequelize.transaction(async (transaction) => {
    invitation = await db.Invitation.create(
      {
        email: normalizedEmail,
        role: inviteRole,
        invitedById: inviter.id,
        tokenHash,
        status: 'PENDING',
        expiresAt: expiry,
      },
      { transaction },
    );

    await sendInvitationEmail({
      to: normalizedEmail,
      invitedByName: inviter.name,
      role: inviteRole,
      token,
      expiresAt: expiry,
    });
  });

  return serializeInvitation(invitation);
}

export async function validateInvitationToken(token) {
  if (typeof token !== 'string' || token.trim().length === 0) {
    throw new HttpError(400, 'Invitation token is required');
  }

  const invitation = await db.Invitation.findOne({
    where: { tokenHash: hashInvitationToken(token.trim()) },
  });

  if (!invitation) {
    throw new HttpError(400, 'Invalid invitation token');
  }

  const usableError = await checkInvitationUsable(invitation);
  if (usableError) {
    throw usableError;
  }

  return {
    email: invitation.email,
    role: invitation.role,
    status: invitation.status,
    expiresAt: invitation.expiresAt,
  };
}
