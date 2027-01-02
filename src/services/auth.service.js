import bcrypt from 'bcrypt';
import db from '../models/index.js';
import env from '../config/env.js';
import { HttpError } from '../utils/httpError.js';
import { signAccessToken } from '../utils/jwt.js';
import {
  validateName,
  validatePassword,
  normalizeEmail,
  isValidEmail,
} from '../utils/validators.js';
import { checkInvitationUsable, hashInvitationToken } from './invitation.service.js';

export function serializeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

/**
 * Registers a new user using a valid invitation token.
 * - Email must match the invitation email.
 * - Role comes from the invitation (never from request input).
 * - Invitation is marked ACCEPTED atomically with user creation.
 */
export async function registerWithInvitation({ token, name, email, password }) {
  if (typeof token !== 'string' || token.trim().length === 0) {
    throw new HttpError(400, 'Invitation token is required');
  }
  const cleanName = validateName(name);
  if (!isValidEmail(email)) {
    throw new HttpError(400, 'A valid email address is required');
  }
  const normalizedEmail = normalizeEmail(email);
  validatePassword(password);

  const passwordHash = await bcrypt.hash(password, env.bcrypt.saltRounds);
  const tokenHash = hashInvitationToken(token.trim());

  const outcome = await db.sequelize.transaction(async (transaction) => {
    // Lock the invitation row to prevent two concurrent registrations with the same token.
    const invitation = await db.Invitation.findOne({
      where: { tokenHash },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    if (!invitation) {
      return { error: new HttpError(400, 'Invalid invitation token') };
    }

    const usableError = await checkInvitationUsable(invitation, { transaction });
    if (usableError) {
      return { error: usableError };
    }

    if (normalizeEmail(invitation.email) !== normalizedEmail) {
      return { error: new HttpError(400, 'Email does not match the invited email address') };
    }

    const existingUser = await db.User.findOne({
      where: { email: normalizedEmail },
      transaction,
    });
    if (existingUser) {
      return { error: new HttpError(409, 'An account with this email already exists') };
    }

    const user = await db.User.create(
      {
        name: cleanName,
        email: normalizedEmail,
        password: passwordHash,
        role: invitation.role,
        isActive: true,
      },
      { transaction },
    );

    invitation.status = 'ACCEPTED';
    invitation.acceptedAt = new Date();
    await invitation.save({ transaction });

    return { user };
  });

  if (outcome.error) {
    throw outcome.error;
  }

  const user = outcome.user;
  return {
    user: serializeUser(user),
    token: signAccessToken(user),
  };
}

export async function login({ email, password }) {
  if (!isValidEmail(email) || typeof password !== 'string' || password.length === 0) {
    throw new HttpError(400, 'Email and password are required');
  }

  const normalizedEmail = normalizeEmail(email);
  const user = await db.User.findOne({ where: { email: normalizedEmail } });
  if (!user) {
    throw new HttpError(401, 'Invalid email or password');
  }

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) {
    throw new HttpError(401, 'Invalid email or password');
  }

  if (!user.isActive) {
    throw new HttpError(403, 'Account is inactive. Please contact an owner or admin.');
  }

  return {
    user: serializeUser(user),
    token: signAccessToken(user),
  };
}
