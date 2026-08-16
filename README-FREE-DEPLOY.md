# LinguaVerse — Free deployment edition

This edition is designed for **Cloudflare Pages + Pages Functions** so the frontend and backend API can live in one project without buying a VPS.

## What you need
- A free Cloudflare account
- A free GitHub account is optional; you can also upload the project through Cloudflare's deployment workflow.
- For live AI/translation features, you need a provider that offers a free tier and its API key. **Do not put the key inside `public/` or frontend JavaScript.**

## Easiest deployment
1. Create a Cloudflare account.
2. Open **Workers & Pages**.
3. Create a Pages project and connect this project/repository.
4. Framework preset: **None**.
5. Build command: leave empty.
6. Build output directory: `public`.
7. Deploy.
8. Cloudflare automatically serves `functions/api/*` as backend endpoints.

Your API endpoints become:
- `/api/languages`
- `/api/course/en`
- `/api/course/bn`
- `/api/course/ar`
- `/api/course/hi`
- `/api/course/ur`
- `/api/translate`

## Free API
The project deliberately does not contain a fake API key. To connect a free translation/AI provider:
- Cloudflare project → Settings → Environment variables
- Add `TRANSLATE_API_URL`
- Add encrypted `TRANSLATE_API_KEY`
- Keep the key server-side.

The exact request format depends on the provider you choose; the backend proxy is already separated so the provider can be changed without exposing the secret to visitors.

## Important limitation
A free hosting plan still has usage limits. No hosting provider can guarantee unlimited traffic, unlimited AI calls, or unlimited database/storage for free.

## Local development
The original Node/Express server is retained for local development, while Cloudflare Pages Functions provide the internet deployment backend.
