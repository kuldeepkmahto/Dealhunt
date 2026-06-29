import { Router } from 'express';
import { body } from 'express-validator';
import { addToWishlist, getWishlist } from '../controllers/wishlistController.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.get('/', getWishlist);
router.post('/add', body('productId').trim().notEmpty(), validate, addToWishlist);

export default router;
