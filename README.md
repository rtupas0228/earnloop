# EarnLoop V7 — Manual payments (test edition)

This is an **unpublished, test-only** Cloudflare Worker + D1 package. No PayMongo or other payment API is connected; no real transfers occur. Payment and withdrawal references must start with DEMO-. Use synthetic sample images and payout destinations. Do not publish a real checkout or upload real financial information until business registration, payment account permissions, privacy/security review and live workflow testing are complete.

## What is included
- Existing eight botanical workspaces with themes, previews, custom entries, yearly/monthly filtering and calendar ICS export.
- Existing welcome introduction video.
- Manual test checkout with method, reference and optional synthetic proof image.
- Owner approval/rejection/refund. Approvals require a manual verification confirmation.
- Single-level direct referral commission (20% of approved order amount, integer centavos), never recruitment or indirect commission.
- Account balance and manual withdrawal queue: minimum ₱100; suggested Friday processing, no automatic scheduler. Pending/processing payments reserve available balance; rejecting releases it; paid marks require a unique synthetic payout reference. Refunds reverse commission and may create a negative balance after a payout.
- Existing eight Excel files served through the authenticated Worker after product approval, not public static files. A refund revokes future access, not files already downloaded. These are the existing workbooks, not a new visual design.
- No external payment gateway or API keys needed.

## Update your existing Cloudflare test deployment
1. Extract this zip; keep the existing **configured wrangler.toml** (the supplied version contains a placeholder D1 ID). Keep existing ADMIN_EMAIL and ADMIN_SETUP_KEY secrets. Backup the database first.
2. Upload/replace worker.js, workbooks.js, schema.sql, and the contents of public/ in your existing repository. The workbooks.js module must be at the project root, **not** in public/.
3. Run schema.sql in the existing test D1 database console. It adds manual_payments and withdrawals without deleting old tables. Or run `npx wrangler d1 execute earnloop --remote --file=schema.sql`. Do not make a second database unnecessarily.
4. Deploy as before. Do not expose ADMIN_SETUP_KEY in source or GitHub.
5. Sign in with existing owner account; create separate test affiliate and customer using the affiliate's referral code or share link. Submit a synthetic test order. Approve it in the owner dashboard. Verify app and workbook access and direct commission. Request test withdrawal (if commission ≥₱100) and process it manually. Test refunds.
6. Old pending orders have no manual reference and cannot be approved; reject them and submit a new simulated checkout. Previously approved **test** orders remain accessible and their old test commissions remain included. Start with a separate empty test DB before eventual production.

## Test result
Run `node test-manual.mjs` using Node 22.13+ (node:sqlite; tested on Node 24). This exercises the Worker using a local SQLite adapter, not actual Cloudflare D1. A deliberately duplicate payment reference logs a UNIQUE constraint error; test verifies rejection and rollback. Covers signup, authorization, duplicate rejection, approval idempotency, direct-only referral logic, download access, withdrawal reservation, payout states and refund reversal.

## Limitations / production checklist
No actual payment accounts or QR codes configured; no automatic payment verification or transfers. Friday is an informational schedule. Not browser-tested, deployed, or security-audited. Existing authentication needs email verification, recovery, throttling/anti-abuse, session and admin management hardening, audit logs, and data backup. Test data and real customer data must be separated. Actual financial proofs/payout destinations need a secure data retention and handling workflow. No ninth diary app, genuine AI assistant, background push, calendar auto-sync or secure private diary lock. No lifetime hosting guarantee; already downloaded XLSX is portable. The intro describes the product concept; only the features described above are implemented. Before live sales, verify tax/registration, merchant payment permissions, customer terms/refund policy, and privacy protection.
