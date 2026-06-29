# DealHunt Implementation Checklist

## Ready For Local Development

- VS Code workspace, recommended extensions, and runnable tasks.
- React + Tailwind + Framer Motion frontend.
- Node + Express backend with foldered routes, controllers, models, services, and middleware.
- Demo data so search, product detail, wishlist, auth, dashboard, and alerts work without API keys.
- Docker Compose for client, server, MongoDB, and Redis.
- Environment templates for root, client, and server.

## Frontend Coverage

- Landing page with the required "Find the Best Deal. Instantly." hero, search, animated product cards, how-it-works, trending searches, trust badges, and footer.
- Search results page with persistent search, filters, sorting, rating/store/price controls, product cards, skeleton loading, and grid/list toggle.
- Product detail page with gallery, best-deal highlight, price history chart, comparison table, price alert modal, similar products, and reviews.
- Login and register pages with JWT-cookie-backed API flow and Google OAuth-ready UI.
- Dashboard with wishlist, active alerts, search history, and profile settings.
- Price alerts page with target price and email notification flow.

## Backend Coverage

- `GET /api/search?q=...`
- `GET /api/product/:id`
- `GET /api/product/:id/history`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/logout`
- `GET /api/auth/me`
- `POST /api/wishlist/add`
- `GET /api/wishlist`
- `POST /api/alerts/set`
- `GET /api/alerts`
- `GET /api/admin/products`
- `POST /api/admin/scrape`

## Demo-Backed Until Credentials Are Added

- Real marketplace integrations use demo data unless `RAPIDAPI_KEY` is set.
- Redis cache falls back to in-memory cache unless `REDIS_URL` is set.
- MongoDB schemas are present; state falls back to memory unless `MONGODB_URI` is set.
- Email alerts log a mock notification unless SMTP variables are set.
- Google OAuth UI is present; OAuth credentials and provider routes still need to be wired for production.

## Production Follow-Ups

- Add real RapidAPI or store-specific adapters in `server/services/scraper.js`.
- Add provider-specific affiliate redirect tracking.
- Add persisted wishlist, alerts, and search history through MongoDB controllers.
- Add OAuth provider setup.
- Add automated tests for API routes and key UI flows.
- Add PWA service worker and browser extension package if those bonus features are needed.
