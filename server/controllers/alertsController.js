import { getProductById } from '../services/scraper.js';
import { sendPriceAlertEmail } from '../services/emailService.js';

const alertsByUser = new Map();

export async function setAlert(req, res, next) {
  try {
    const userKey = getUserKey(req);
    const productId = String(req.body.productId || '');
    const product = await getProductById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found.' });

    const alert = {
      id: `alert-${Date.now()}`,
      productId: product.id,
      title: product.title,
      targetPrice: Number(req.body.targetPrice),
      currentPrice: product.lowestPrice,
      email: req.body.email || req.user?.email || 'demo@dealhunt.local',
      notified: false,
      createdAt: new Date().toISOString()
    };

    const alerts = [alert, ...(alertsByUser.get(userKey) || [])];
    alertsByUser.set(userKey, alerts);

    await sendPriceAlertEmail({
      email: alert.email,
      productTitle: alert.title,
      targetPrice: alert.targetPrice,
      currentPrice: alert.currentPrice
    });

    res.status(201).json({ alert, alerts });
  } catch (error) {
    next(error);
  }
}

export function getAlerts(req, res) {
  res.json({ alerts: alertsByUser.get(getUserKey(req)) || [] });
}

export function getAllAlertProductIds() {
  return [...new Set([...alertsByUser.values()].flat().map((alert) => alert.productId))];
}

function getUserKey(req) {
  return req.user?.id || 'demo-session';
}
