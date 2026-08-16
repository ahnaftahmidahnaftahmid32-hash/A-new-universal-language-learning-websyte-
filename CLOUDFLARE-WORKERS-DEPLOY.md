# LinguaVerse — Cloudflare Workers edition

This package deploys the website and backend API together with Cloudflare Workers Static Assets.

GitHub, if used, is only source storage/version control. GitHub Pages is NOT used and the backend runs on Cloudflare Workers.

## Deployment
1. Put this folder in a Git repository.
2. Cloudflare Dashboard → Workers & Pages → Create application.
3. Import the repository.
4. Keep the included `wrangler.json`.
5. Deploy.
6. Open the generated `workers.dev` address.
7. Test `/api/languages`.

## API secrets
No fake API key is included. Add `TRANSLATE_API_URL` and encrypted `TRANSLATE_API_KEY` as Worker environment variables if you choose a provider with a free tier.

Never put secrets in `public/app.js`.

## Free-plan note
Cloudflare's Free Workers plan has usage limits, and third-party AI/translation providers have their own limits. Free does not mean unlimited.
