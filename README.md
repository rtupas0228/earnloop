# EarnLoop V8 — Themes, workspace assistant and manual payments (test edition)

This is an **unpublished, test-only** Cloudflare Worker + D1 package. No PayMongo or other payment API is connected; no real transfers occur. Payment and withdrawal references must start with DEMO-. Use synthetic sample images and payout destinations. Do not publish a real checkout or upload real financial information until business registration, payment account permissions, privacy/security review and live workflow testing are complete.


## V8 update: where is owner access?
Once the existing owner account is signed in, the top navigation shows **Owner Dashboard** with the pending count. The account panel also has a shortcut to payment approvals. Click **Approve verified test purchase** after checking the simulated reference.

First-time owner registration only: Cloudflare dashboard → Workers & Pages → earnloop Worker → Settings → Variables and Secrets. Confirm `ADMIN_EMAIL` is your intended owner email and set a secret named `ADMIN_SETUP_KEY` to a strong value you create privately. If it already exists and you have a registered owner account, do not change it unnecessarily. Use that secret only in the “First-time owner registration only” field, not in normal login. Never commit the secret. If the email is already registered, do not create another account; sign in. Because email verification is not yet implemented, keep this a private test system.

## V8 sound and design
- First visit shows a prominent **Play introduction with sound** button; replay from homepage starts with sound on a user click. Existing soundtrack was increased by ~7 dB relative to its original stem while retaining narration, with peak limiting. Browsers may block audio autoplay; visitor tap is required. The 36-second MP4 retains H.264 video and AAC audio.
- 12 explicitly named theme buttons including plain sand, paw/animal, original chibi-inspired, galaxy, ocean and retro visual artwork, plus original floral/corporate palettes. All eight existing apps have daily greetings, local insights, progress encouragement and chat-style suggested prompts. Business insights compare dated sales and expenses; operating result is not formal accounting profit.
- Public preview is a **local rule-based interactive guide**, not generative AI. No prompt or entries leave the browser in local mode. Live generative AI is implemented as optional Cloudflare Workers AI integration, disabled by default. Only a signed-in owner can use it on demo pages; approved purchasers can use it inside purchased workspaces, subject to cap and consent. This distinction is visible in the UI. No chat history is saved or actions automatically executed.

## Optional live AI activation (test only)
1. Keep your existing configured wrangler.toml and D1 database ID; append `[ai]` with `binding = "AI"` if missing, and set `AI_ENABLED = "true"` under the existing `[vars]` section (create that section only if absent). The supplied template has AI disabled. Enable Workers AI on your account and review pricing first. Docs: https://developers.cloudflare.com/workers-ai/ and https://developers.cloudflare.com/workers-ai/platform/pricing/.
2. Run the updated schema.sql on your existing **test** database to add ai_requests, then deploy the updated Worker and public assets.
3. Sign in as owner; open any public demo. The optional Ask live AI button appears only when the binding and flag are enabled. Type a question, confirm the consent checkbox, click the live AI button. Use synthetic test data only.
4. The site caps live inference at 3 requests per account per UTC day and 40 total per UTC day; failed requests also consume allowance. An actual model response requires an enabled Cloudflare account and may incur charges. It sends only the user-typed question and sanitized numerical aggregates, not entry titles or account identifiers. Users must not enter confidential details. For production review privacy, billing and quotas, add verified authentication and resource safeguards. Set AI_ENABLED back to false to disable live calls.

## V8 verification
`node test-preview-logic.cjs`: passed all eight app demos, 12 theme selectors, character art, entry creation, and local guide reply interactions using a mock DOM. `node test-manual.mjs`: passed original tests and new AI consent, purchased-access, owner-demo and per-user quota tests with a mocked model. `test-preview.cjs` is a browser smoke test provided for a system with Chromium installed; could not execute here because the Chromium executable is missing. No live model inference or device audio playback was tested.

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
No actual payment accounts or QR codes configured; no automatic payment verification or transfers. Friday is an informational schedule. Not deployed or security-audited. Browser runtime was unavailable in the test environment; actual playback and visual layout need device testing. Existing authentication needs email verification, recovery, throttling/anti-abuse, session and admin management hardening, audit logs, and data backup. Test data and real customer data must be separated. Actual financial proofs/payout destinations need a secure data retention and handling workflow. No ninth diary app, background push, calendar auto-sync or secure private diary lock. No lifetime hosting guarantee; already downloaded XLSX is portable. The intro describes the product concept; only the features described above are implemented. Before live sales, verify tax/registration, merchant payment permissions, customer terms/refund policy, and privacy protection.
