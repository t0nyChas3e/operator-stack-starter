# Operator Stack Starter

Cloudflare-first starter for fast MVPs.

## What it includes
- Cloudflare Worker entrypoint
- basic health and JSON endpoints
- docs scaffold
- `.env.example`
- verify + launch checklists

## Commands
```bash
npm install
npm run dev
npm run deploy
npm run check
```

## Default routes
- `/` → starter landing page
- `/health` → health check JSON
- `/api/ping` → API smoke endpoint

## Deploy
This starter is designed for Cloudflare Workers.

1. authenticate with Cloudflare
2. update `wrangler.jsonc` name if needed
3. deploy:
```bash
npm run deploy
```

## Live smoke deployment
- `https://operator-stack-starter.thechas3.workers.dev`
