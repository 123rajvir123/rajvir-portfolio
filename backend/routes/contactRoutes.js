import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { contactValidationRules, handleValidationErrors } from '../middleware/validateContact.js';
import { submitContact } from '../controllers/contactController.js';

const router = Router();

const contactLimiter = rateLimit({
  windowMs: Number(process.env.CONTACT_RATE_WINDOW_MS) || 15 * 60 * 1000,
  limit: Number(process.env.CONTACT_RATE_LIMIT) || 8,
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => process.env.NODE_ENV === 'test',
  message: {
    success: false,
    message: 'Too many messages sent from this address. Please try again in a little while.',
  },
});

router.post('/', contactLimiter, contactValidationRules, handleValidationErrors, submitContact);

export default router;
