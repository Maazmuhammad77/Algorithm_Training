import { Router } from 'express';
import healthRoutes from './health.routes.js';

const router = Router();

router.use('/health', healthRoutes);

// Future modules:
// router.use('/auth', authRoutes);
// router.use('/users', userRoutes);
// router.use('/invitations', invitationRoutes);
// router.use('/projects', projectRoutes);
// router.use('/tasks', taskRoutes);
// ...

export default router;
