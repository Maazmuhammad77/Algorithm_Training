import { Router } from 'express';
import {
  createInvitationHandler,
  validateInvitationHandler,
} from '../controllers/invitation.controller.js';
import { authenticate, authorize } from '../middlewares/auth.js';

const router = Router();

// Public: lets the registration page validate an invitation token before submission.
router.get('/validate', validateInvitationHandler);

// Only Owner, Admin and Manager can create invitations (invitee role rules are
// enforced in the invitation service).
router.post(
  '/',
  authenticate,
  authorize('OWNER', 'ADMIN', 'MANAGER'),
  createInvitationHandler,
);

export default router;
