const mysql = require('mysql2/promise');
const cerateTables = require('./tables');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

async function initDB() {
  try {
    const conn = await pool.getConnection();
    console.log('Database connected successfully.');

    // Only run in development
    if (process.env.NODE_ENV !== 'production') {
      // Users table
      await cerateTables(conn);

      console.log('Tables ensured for development.');
    }

    conn.release();
  } catch (err) {
    console.error('Database connection failed:', err);
    process.exit(1);
  }
}

initDB();

module.exports = pool;
