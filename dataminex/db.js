import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

let pool = null;
let isMockMode = false;

if (!process.env.DATABASE_URL) {
  console.warn('⚠️ DATABASE_URL not specified. Falling back to MOCK database.');
  isMockMode = true;
} else {
  try {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });

    // ✅ Proper connection test
    await pool.connect();
    console.log("✅ Connected to PostgreSQL database successfully.");

  } catch (err) {
    console.error("❌ PostgreSQL connection failed:", err.message);
    isMockMode = true;
  }
}