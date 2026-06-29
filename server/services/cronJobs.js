import cron from 'node-cron';
import { getAllAlertProductIds } from '../controllers/alertsController.js';
import { getAllWishlistProductIds } from '../controllers/wishlistController.js';
import { refreshTrackedProducts } from './scraper.js';

export function startCronJobs() {
  cron.schedule('0 */6 * * *', async () => {
    const productIds = [...new Set([...getAllWishlistProductIds(), ...getAllAlertProductIds()])];
    if (!productIds.length) return;
    const refreshed = await refreshTrackedProducts(productIds);
    console.log(`Refreshed ${refreshed.length} tracked DealHunt products.`);
  });
}
