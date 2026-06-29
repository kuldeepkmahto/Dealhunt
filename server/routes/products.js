import { Router } from 'express';
import { query } from 'express-validator';
import { detail, history, search } from '../controllers/productsController.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.get('/search', query('q').optional().trim().escape(), validate, search);
router.get('/product/:id/history', history);
router.get('/product/:id', detail);

export default router;
