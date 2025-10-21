import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // Render will inject this
  ssl: {
    rejectUnauthorized: false, // Needed for Render's managed PostgreSQL
  },
});

export default pool;
