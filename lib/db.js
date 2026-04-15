// lib/db.js
import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing from your .env.local file");
}

export const sql = neon(process.env.DATABASE_URL);