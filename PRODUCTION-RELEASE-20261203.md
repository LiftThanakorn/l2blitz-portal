# Production release — 2026-12-03

- Target: existing Cloudflare Pages project l2blitz, production domain https://l2blitz.pages.dev.
- Previous production deployment: 4fd96893-c441-443c-8a44-f4360d61caf6 (source ab2c856); retained for rollback.
- Legacy payment UI: copied the public /topup HTML and its JS/CSS from the previous production deployment; exact JS/CSS hashes preserved. Only HTML asset paths and links leaving /topup were changed.
- Worker: based on release/2026-11-14-published, with same-origin legacy payment routing and preexisting production public PvP/PK/clan rankings policy. Olympiad and castles remain gated. No secrets are committed; use existing project production bindings.
- Frontend public flags reflect current live launch policy. They do not authorize backend operations.
- Cloudflare default SPA fallback replaces the invalid _redirects catch-all.
- Build: npm run build:web (root); deploy dist to project l2blitz using production branch main. Local source remains on redesign/one-page-fantasy.
- Smoke checks: new homepage, /info, /downloads, image, legacy /topup and bundle, read-only API status, unauthenticated topup endpoints, privacy gates. Do not create a payment order during smoke checks.
- Rollback: in Cloudflare Pages deployments, restore previous production deployment 4fd96893-c441-443c-8a44-f4360d61caf6.