import { Router } from 'express';
import sequelize from '../db/sequelize.js';

const router = Router();

// Liveness check — does not touch the database.
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API is running',
    data: {
      status: 'ok',
      environment: process.env.NODE_ENV || 'development',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });
});

// Readiness check — verifies the database connection.
router.get('/db', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({
      success: true,
      message: 'Database connection is healthy',
      data: { status: 'ok' },
    });
  } catch (error) {
    console.error('[health] database check failed:', error.message);
    res.status(503).json({
      success: false,
      message: 'Database connection failed',
    });
  }
});

export default router;
