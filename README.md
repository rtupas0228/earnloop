# EarnLoop V14 — Payment Settings and Withdrawal Details (test edition)

A Cloudflare Worker + D1 upgrade for the existing EarnLoop project. This is a **test-only** package, not a live payment service. No real payment or transfer is connected. Use synthetic test references beginning DEMO- and synthetic proof/payout details. Do not collect actual customer money or private information until registration, merchant permissions, security/privacy review and live workflow verification are complete.

## Update your existing GitHub / Cloudflare project

1. Extract this ZIP. Back up your current repository and existing D1 test database.
2. Replace `worker.js`, `workbooks.js`, `schema.sql`, and the files inside `public/` in the same repository. Keep your **existing configured wrangler.toml** with your actual D1 database ID. The included wrangler.toml is a template, not a ready-to-deploy database configuration. Do not move workbooks.js into public/.
3. In Cloudflare D1, select your existing test database. Open Console and execute schema.sql. Existing tables and product IDs are retained. Alternatively, use `npx wrangler d1 execute earnloop --remote --file=schema.sql` with your configured test database.
4. Commit the files to GitHub and deploy the existing Worker again. Do not make a second D1 database unnecessarily.
5. Reload the website. Preview each product; switch themes and try adding sample entries. The preview does not persist edits.
6. Sign in with the existing owner email and account password; check Owner Dashboard. Register a separate test customer and affiliate. Make and approve a synthetic order, open its workspace, save an entry and reopen. Download the Excel companion for the original products. Test refunds and direct commission with test data only.

## V14 owner receiving accounts and payout details (test only)
Before deploying, run the complete updated schema.sql in your existing D1 test database. It adds payment_settings and withdrawal_details without modifying existing rows. Backup first. Keep the configured wrangler.toml, D1 ID, ADMIN_EMAIL, and keep_vars=true.

Owner Dashboard → Payment Settings: choose GCash, Maya, QR Ph, bank transfer or PayPal, input a fictional DEMO- account holder and DEMO- wallet identifier and/or a sample QR image. Built-in QR contains only EARNLOOP-DEMO-NO-PAYMENT, not a payment instruction. Confirm synthetic details and save. Checkout shows selected method's configured sample account. No real phone numbers, QR codes, receipts or money should be provided. Old test checkout still works if no settings are configured.

Withdrawals: a test affiliate earning at least ₱100 submits amount, method, DEMO- holder, DEMO- account identifier and/or sample QR, confirms synthetic details. The withdrawal captures a snapshot. Owner can inspect holder, identifier, and sample QR, mark processing and then mark test paid with a unique DEMO- reference; customer can see status and reference. Only owner and requesting account can fetch the withdrawal QR. No payment service or actual wallet transfer runs. The owner would perform a real manual transfer externally only after a separate production-ready launch, permissions, registration and security review. No actual payment account is stored or verified. Real QR images cannot be automatically identified; do not upload any. Existing withdrawal rows remain visible as legacy simulated requests.

## Owner access
Cloudflare → Workers & Pages → earnloop → Settings → Variables and Secrets.
- ADMIN_EMAIL is your intended owner email.
- ADMIN_SETUP_KEY is a strong secret you choose privately for **first-time owner registration** only. Never commit it to GitHub, put it in wrangler.toml, or share it. Keep the existing keys if already configured.
- An existing owner account signs in with its normal account password, not the setup key. If the screen says Signed in as customer, verify ADMIN_EMAIL in the deployed Worker environment matches the registered email and redeploy. The owner role uses that email, not a separate admin account. The setup key field is for registration only. Registration requires a 12–128 character password.
- Owner Dashboard appears after successful owner login. Approve or reject orders after checking the synthetic reference. Old pending orders without a manual reference must be rejected and resubmitted.
- Email verification and recovery are not yet implemented; keep this private for tests.

## Basic Excel and Premium app editions
New Basic purchases are downloadable Excel files only, with no interactive app or AI access. Prices: Personal Finance ₱300, Career ₱350, Business ₱450, Life Planner ₱350, Freelancer ₱400, Content ₱400, Wellness ₱300, Operations ₱500. Private Diary remains Premium only because there is no Excel diary companion. Premium prices and the collection are unchanged. Store cards list existing workbook tabs and offer interactive Premium app previews. Worksheets themselves are unchanged.

New Basic Excel SKUs are IDs 19–26; existing Premium and bundle IDs are unchanged. V10 legacy Basic apps (IDs 10–18) are no longer sold; any already-approved legacy entitlement remains accessible to avoid removing previously purchased access. New Excel-only purchases grant authenticated workbook downloads but not app access, workspace API or live AI. Premium remains a separate full-price purchase, with no automatic upgrade credit and no automatic transfer of Excel entries into the app. Refunding Premium leaves any independently purchased Excel download entitlement active. Direct referral remains 20%, calculated from the actual server-side order price.

## V13 meaningful record icons
Premium entries now automatically select emojis from the entry title and custom category: Rent 🏠, Groceries 🛒, Electricity 💡, Internet 📶, Salary 💰, Water 🚰, and many others. All other app categories use meaningful icons rather than up/down arrows. Unrecognized titles use an app/category fallback; emoji rendering varies by device. No data, prices, checkout, or schema changes. Existing V12 installations can replace only public/studio.js, public/studio.css and public/app.html. Keep your existing configured Wrangler file and add the top-level line keep_vars = true before [assets] (the included template contains it; don't replace your real D1 ID). Check the deployed runtime ADMIN_EMAIL if owner access is missing.

## V12 record redesign
Every Premium app now has its own record presentation instead of a repeated flat list: grouped finance transaction cards, business register cards, planner dates and goal cards, career opportunity stage cards, freelancer invoice/project receipts, content editorial cards, wellness activity tiles, operations tickets, and private diary memory cards. Theme choices still work. Legacy Basic and new Excel-only access are unchanged. Stored records, pricing, D1 schema and owner settings are unchanged from V11. The updated app assets use a V13 cache-busting query. Verify the appearance on your actual device after deployment; local tests use mock DOM rather than a real browser.

## Premium layouts
Nine differentiated workspaces: personal finance, business performance, daily planner, private journal, career, freelancer, content, wellness, operations. Choose from 12 appearance themes: botanical/floral, business, animal/paw, original chibi, ocean, night, plain, blush, mocha, lavender, retro, luxury. Product-specific design, daily greetings, entries, period views, charts, goals, checklists, stage tracking (where relevant), and calendar export. Monthly/yearly records are based on entered dates. Purchased apps start with the customer's own data, not demo figures. Business operating result is an estimate based on recorded sales and costs, not formal accounting profit.

The original eight product IDs (0–7) and bundle ID (8) remain compatible. Private diary Premium is ID 9, with a test price of ₱699; the existing ₱3,499 bundle includes it, including prior approved bundle customers. The eight original Excel companions are unchanged and protected by the server. Private diary does not include an Excel companion. A refund revokes future access, not previously downloaded files.

Private diary: separate passphrase, client-side AES-GCM encryption with a PBKDF2-derived key, picture upload/capture and encrypted server storage. No diary AI or plaintext diary export. Use synthetic content while testing; encryption and application are not independently audited. A lost passphrase cannot be recovered. Storage is limited to 100 KB per workspace; photos are compressed and are intended for small test entries.

## AI, calendar, introduction
The local assistant provides rule-based guidance to demo users and purchased workspaces. Optional live AI requires an enabled Cloudflare Workers AI binding and consent, and is unavailable for private diary. Keep the existing configured wrangler.toml, append [ai] with binding = "AI" if missing, and set AI_ENABLED = "true" under the existing [vars] section (create it only if absent). Template disables it by default. Run schema.sql, redeploy and check pricing first: https://developers.cloudflare.com/workers-ai/platform/pricing/. Signed-in owner may test on previews; approved purchasers may use it in purchased apps. The existing site safety/billing caps are 3 live requests per user per UTC day, 40 total per UTC day. Live model sees the user question and sanitized numerical aggregates, not diary contents or record titles. No confidential details should be entered.

Calendar reminders use .ics file export/import to the phone calendar; there is no automatic sync or background push. Home-screen installation depends on browser/platform. The welcome video contains narration and original music; tap Play to enable audio (autoplay can be blocked). Public introduction discusses direct referrals, not owner earnings.

## Manual test payments and referrals
No PayMongo keys required. Approved manual test purchases earn a 20% direct referral credit only, no indirect or recruitment commission. Withdrawal minimum ₱100; pending/processing reservations and manual simulated payout references, with suggested Friday processing. No automatic transfers or schedules. Refunds reverse commissions and may leave a negative balance after payout.

## Verification and limitations
Run `node test-manual.mjs` (Node 22.13+ with node:sqlite) and `node test-studio-logic.cjs`. Local SQLite/mocked Cloudflare and mock DOM tests cover registration, authorization, manual approval, direct-only referral, protected Excel, payout states, refund reversal, diary access and encrypted payload round trip, AI consent/access/quota with mocked inference, nine demo layouts and eight purchased layouts using legacy data; Excel-only pricing, protected download entitlement, blocked app/AI access, refund behavior, existing legacy entitlement, and owner email normalization. A deliberate duplicate reference logs a UNIQUE constraint warning as expected. These are not live Cloudflare or physical-device tests. Browser runtime and live model were unavailable here. Visual layout, real device video playback, install and calendar import must be checked after deploying privately.

Not deployed by this package; no lifetime hosting guarantee. No real payment verification. Before launch, implement email verification, account recovery, rate limits, security audit, backup/restore, data retention and admin/session hardening, test all flows, review customer terms, merchant permissions, registration/tax requirements and privacy obligations.
