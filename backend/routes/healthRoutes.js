import { Router } from 'express';
import mongoose from 'mongoose';

const router = Router();

const READY_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

router.get('/', (req, res) => {
  const dbState = READY_STATES[mongoose.connection.readyState] || 'unknown';
  res.status(200).json({
    success: true,
    message: 'Rajvir Kaur portfolio API is running.',
    data: {
      status: 'ok',
      database: dbState,
      uptime: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    },
  });
});

export default router;
