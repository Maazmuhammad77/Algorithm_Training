import {
  createInvitation,
  validateInvitationToken,
} from '../services/invitation.service.js';

export async function createInvitationHandler(req, res) {
  const { email, role, expiresAt } = req.body ?? {};
  const invitation = await createInvitation({
    inviter: req.user,
    email,
    role,
    expiresAt,
  });

  res.status(201).json({
    success: true,
    message: 'Invitation created and sent successfully',
    data: { invitation },
  });
}

export async function validateInvitationHandler(req, res) {
  const invitation = await validateInvitationToken(req.query.token);

  res.json({
    success: true,
    message: 'Invitation is valid',
    data: { invitation },
  });
}
