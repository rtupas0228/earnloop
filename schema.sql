CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,email TEXT UNIQUE NOT NULL,password TEXT NOT NULL,salt TEXT NOT NULL,code TEXT UNIQUE NOT NULL,referrer TEXT REFERENCES users(id));
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user_id TEXT NOT NULL,expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY,user_id TEXT NOT NULL,product INTEGER NOT NULL,amount INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'pending',referrer TEXT,commission INTEGER NOT NULL DEFAULT 0);

CREATE TABLE IF NOT EXISTS workspaces(user_id TEXT NOT NULL,product INTEGER NOT NULL,data TEXT NOT NULL,PRIMARY KEY(user_id,product));

-- Manual payment test workflow. Safe to run again on an existing EarnLoop database.
CREATE TABLE IF NOT EXISTS manual_payments(
 order_id TEXT PRIMARY KEY REFERENCES orders(id),
 method TEXT NOT NULL, reference TEXT NOT NULL, proof TEXT NOT NULL DEFAULT '',
 created INTEGER NOT NULL, UNIQUE(method,reference)
);
CREATE TABLE IF NOT EXISTS withdrawals(
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
 amount INTEGER NOT NULL CHECK(amount>=10000),
 method TEXT NOT NULL, destination TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','processing','paid','rejected')),
 payout_reference TEXT UNIQUE, created INTEGER NOT NULL
);

-- AI test quota: one row per allowed request; UTC day.
CREATE TABLE IF NOT EXISTS ai_requests(
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL, day TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS ai_requests_day_user ON ai_requests(day,user_id);

-- V14 test-only receiving accounts and withdrawal snapshots. Existing rows retained.
CREATE TABLE IF NOT EXISTS payment_settings(
 method TEXT PRIMARY KEY, holder TEXT NOT NULL, destination TEXT NOT NULL,
 qr TEXT NOT NULL DEFAULT '', updated INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS withdrawal_details(
 withdrawal_id TEXT PRIMARY KEY REFERENCES withdrawals(id), holder TEXT NOT NULL,
 qr TEXT NOT NULL DEFAULT ''
);

-- V17: isolated live financial ledger. Never copy test rows into these tables.
CREATE TABLE IF NOT EXISTS live_orders(id TEXT PRIMARY KEY,user_id TEXT NOT NULL,product INTEGER NOT NULL,amount INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'pending',referrer TEXT,commission INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS live_manual_payments(
 order_id TEXT PRIMARY KEY REFERENCES live_orders(id),
 method TEXT NOT NULL, reference TEXT NOT NULL, proof TEXT NOT NULL DEFAULT '',
 created INTEGER NOT NULL, UNIQUE(method,reference)
);
CREATE TABLE IF NOT EXISTS live_withdrawals(
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
 amount INTEGER NOT NULL CHECK(amount>=10000),
 method TEXT NOT NULL, destination TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','processing','paid','rejected')),
 payout_reference TEXT UNIQUE, created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS live_payment_settings(
 method TEXT PRIMARY KEY, holder TEXT NOT NULL, destination TEXT NOT NULL,
 qr TEXT NOT NULL DEFAULT '', updated INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS live_withdrawal_details(
 withdrawal_id TEXT PRIMARY KEY REFERENCES live_withdrawals(id), holder TEXT NOT NULL,
 qr TEXT NOT NULL DEFAULT ''
);
CREATE UNIQUE INDEX IF NOT EXISTS live_payment_reference_unique ON live_manual_payments(reference);
-- V18: access suspension, personalized license receipts; no existing payment rows changed.
CREATE TABLE IF NOT EXISTS license_revocations(order_id TEXT PRIMARY KEY, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS workbook_licenses(
 license_id TEXT PRIMARY KEY,
 order_id TEXT NOT NULL,
 product INTEGER NOT NULL,
 created INTEGER NOT NULL,
 UNIQUE(order_id,product)
);
CREATE INDEX IF NOT EXISTS sessions_by_user ON sessions(user_id,expires);
-- V19: exact currency and checkout minor units; existing orders remain PHP.
CREATE TABLE IF NOT EXISTS order_payment_currency (
 order_id TEXT PRIMARY KEY,
 currency TEXT NOT NULL CHECK(currency IN ('PHP','USD')),
 checkout_amount INTEGER NOT NULL CHECK(checkout_amount>0),
 reference_rate REAL NOT NULL
);
-- V21: encrypted progress photos, separated by account and payment mode.
CREATE TABLE IF NOT EXISTS wellness_photos (
 user_id TEXT NOT NULL, mode TEXT NOT NULL CHECK(mode IN ('test','live')),
 id TEXT NOT NULL, created INTEGER NOT NULL, salt TEXT NOT NULL,
 iv TEXT NOT NULL, ciphertext TEXT NOT NULL,
 PRIMARY KEY(user_id,mode,id)
);
-- V22: encrypted date metadata for scalable wellness photo library.
CREATE TABLE IF NOT EXISTS wellness_photo_meta (
 user_id TEXT NOT NULL, mode TEXT NOT NULL, id TEXT NOT NULL,
 iv TEXT NOT NULL, ciphertext TEXT NOT NULL,
 PRIMARY KEY(user_id,mode,id)
);
