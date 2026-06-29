import { Router } from 'express';
import { body } from 'express-validator';
import { login, logout, me, register } from '../controllers/authController.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.get('/me', me);
router.get('/logout', logout);

router.post(
  '/register',
  body('name').trim().isLength({ min: 2 }).withMessage('Name is required.'),
  body('email').isEmail().withMessage('Valid email is required.').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters.'),
  validate,
  register
);

router.post(
  '/login',
  body('email').isEmail().withMessage('Valid email is required.').normalizeEmail(),
  body('password').isLength({ min: 1 }).withMessage('Password is required.'),
  validate,
  login
);

export default router;
