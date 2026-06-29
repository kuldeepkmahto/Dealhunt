import { Router } from 'express';
import { body } from 'express-validator';
import { getAlerts, setAlert } from '../controllers/alertsController.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.get('/', getAlerts);
router.post(
  '/set',
  body('productId').trim().notEmpty().withMessage('Product is required.'),
  body('targetPrice').isInt({ min: 1 }).withMessage('Target price must be in paise.'),
  body('email').optional({ checkFalsy: true }).isEmail().normalizeEmail(),
  validate,
  setAlert
);

export default router;
