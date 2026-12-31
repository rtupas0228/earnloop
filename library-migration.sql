-- V22: encrypted date metadata for scalable wellness photo library.
CREATE TABLE IF NOT EXISTS wellness_photo_meta (
 user_id TEXT NOT NULL, mode TEXT NOT NULL, id TEXT NOT NULL,
 iv TEXT NOT NULL, ciphertext TEXT NOT NULL,
 PRIMARY KEY(user_id,mode,id)
);
