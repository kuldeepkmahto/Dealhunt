import 'dotenv/config';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { connectDatabase } from './services/database.js';
import { attachUser } from './middleware/auth.js';
import { apiLimiter } from './middleware/rateLimit.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import adminRoutes from './routes/admin.js';
import alertRoutes from './routes/alerts.js';
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import wishlistRoutes from './routes/wishlist.js';
import { startCronJobs } from './services/cronJobs.js';

const app = express();
const port = Number(process.env.PORT || 5000);
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

app.use(helmet());
app.use(
  cors({
    origin: clientUrl,
    credentials: true
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());
app.use(apiLimiter);
app.use(attachUser);

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    app: 'DealHunt API',
    mode: process.env.RAPIDAPI_KEY ? 'live-ready' : 'demo'
  });
});

app.use('/api/auth', authRoutes);
app.use('/api', productRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/admin', adminRoutes);

app.use(notFound);
app.use(errorHandler);

connectDatabase().finally(() => {
  startCronJobs();
  app.listen(port, () => {
    console.log(`DealHunt API running on http://localhost:${port}`);
  });
});
