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
