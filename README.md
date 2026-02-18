# example-remix

A server-side counter app built with [Remix](https://remix.run/), ready to deploy on [Trapiche](https://trapiche.cloud).

## Deploy on Trapiche

1. Push this repo to your GitHub account
2. Go to [trapiche.cloud](https://trapiche.cloud) and create a new deployment
3. Select this repository — Trapiche detects Remix automatically
4. Done. Runs in a Docker container managed by Trapiche.

## Detection

Trapiche detects this as a **Remix** app via `"@remix-run/react"` in `package.json`.
- Deploy mode: **SSR / Docker**
- Build command: `npm run build`
- Start command: `npm start` → `remix-serve ./build/server/index.js`

## Local development

```bash
npm install
npm run dev
# open http://localhost:5173
```
