import { Router } from 'express';
import { products, scrape } from '../controllers/adminController.js';

const router = Router();

router.get('/products', products);
router.post('/scrape', scrape);

export default router;
