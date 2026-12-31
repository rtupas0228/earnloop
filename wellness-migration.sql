-- V21: encrypted progress photos, separated by account and payment mode.
CREATE TABLE IF NOT EXISTS wellness_photos (
 user_id TEXT NOT NULL, mode TEXT NOT NULL CHECK(mode IN ('test','live')),
 id TEXT NOT NULL, created INTEGER NOT NULL, salt TEXT NOT NULL,
 iv TEXT NOT NULL, ciphertext TEXT NOT NULL,
 PRIMARY KEY(user_id,mode,id)
);
