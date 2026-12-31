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
