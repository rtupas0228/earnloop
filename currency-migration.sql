-- V19: exact currency and checkout minor units; existing orders remain PHP.
CREATE TABLE IF NOT EXISTS order_payment_currency (
 order_id TEXT PRIMARY KEY,
 currency TEXT NOT NULL CHECK(currency IN ('PHP','USD')),
 checkout_amount INTEGER NOT NULL CHECK(checkout_amount>0),
 reference_rate REAL NOT NULL
);
