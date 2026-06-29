# DealHunt

DealHunt is a full-stack price comparison starter app built for local development in VS Code. It includes a React + Tailwind frontend, an Express API, MongoDB models, Redis-backed caching with an in-memory fallback, JWT auth, price alerts, and demo data so the app works before you add real commerce API keys.

## Open in VS Code

```powershell
cd C:\Users\kunda\Documents\Codex\2026-06-25\i\outputs\dealhunt
code dealhunt.code-workspace
```

Install the recommended extensions when VS Code prompts you.

## Run Locally

```powershell
npm install
copy client\.env.example client\.env
copy server\.env.example server\.env
npm run dev
```

The frontend runs at `http://localhost:5173` and the API runs at `http://localhost:5000`.

The app uses mock product data when `RAPIDAPI_KEY`, MongoDB, or Redis are not configured. That makes it safe to demo first and integrate real services later.

## Run With Docker

```powershell
copy .env.example .env
npm run docker:up
```

Docker starts the client, server, MongoDB, and Redis.

## Project Structure

```text
client/
  src/components   Reusable UI such as cards, charts, search, filters
  src/pages        Home, search, product detail, auth, dashboard, alerts
  src/hooks        Search, wishlist, and price-alert hooks
  src/context      Auth and theme providers
  src/utils        Price formatting, discounts, sorting

server/
  routes           Express route modules
  controllers      Request handlers
  models           Mongoose schemas
  services         Search, normalization, cache, email, cron jobs
  middleware       Auth, rate limiting, errors
  data             Demo products and store metadata
```

See `IMPLEMENTATION_CHECKLIST.md` for a spec-by-spec status view.

## Environment Variables

Client:

- `VITE_API_URL` defaults to `http://localhost:5000`

Server:

- `PORT`
- `CLIENT_URL`
- `MONGODB_URI`
- `REDIS_URL`
- `JWT_SECRET`
- `RAPIDAPI_KEY`
- `RAPIDAPI_HOST`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `ALERT_FROM`

## Next Integrations

1. Add a real RapidAPI Shopping or Product Search key in `server/.env`.
2. Replace the demo fetcher in `server/services/scraper.js` with provider-specific adapters.
3. Enable MongoDB persistence by setting `MONGODB_URI`.
4. Enable Redis caching by setting `REDIS_URL`.
5. Configure SMTP for price alert emails.
