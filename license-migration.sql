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
