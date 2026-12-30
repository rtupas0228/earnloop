# EarnLoop V4 — application-only test prototype
No Excel files or R2 bucket required. Eight browser workspaces share a configurable engine with category-specific metrics, labels and sample previews. Six themes, monthly filtering, calendar ICS export and account storage. Demo links work without purchase on deployed site; demo changes are not persisted.

## Cloudflare setup
1. Install Node.js and run `npx wrangler login`.
2. Run `npx wrangler d1 create earnloop` (or use an existing test database). Put its ID in wrangler.toml.
3. Run `npx wrangler d1 execute earnloop --remote --file=schema.sql`.
4. Set `npx wrangler secret put ADMIN_EMAIL` and `npx wrangler secret put ADMIN_SETUP_KEY`.
5. Run `npx wrangler deploy`. Register owner using setup key, then separate customer. Request test purchase and approve it from owner dashboard. Check library access and direct referral commission.

No real payments, withdrawals, automatic calendar sync or background push. Calendar notifications depend on importing ICS and calendar settings. PWA support is basic. Not production-ready: authentication hardening, rate limits, recovery, email verification, payment/refund handling, payout controls, privacy and backups remain necessary. All prices and commissions are simulated. No indirect commissions. Not deployed or browser end-to-end tested.
