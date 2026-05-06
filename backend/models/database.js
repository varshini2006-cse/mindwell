const { Pool } = require("pg");
const config = require("../config/config");

const adminPool = new Pool({
  host: config.dbHost,
  port: config.dbPort,
  user: config.dbUser,
  password: config.dbPassword,
  database: config.dbAdminDatabase,
});

const pool = new Pool({
  host: config.dbHost,
  port: config.dbPort,
  user: config.dbUser,
  password: config.dbPassword,
  database: config.dbName,
});

const createDatabaseIfMissing = async () => {
  if (config.dbName === config.dbAdminDatabase) {
    return;
  }

  const exists = await adminPool.query(
    "SELECT 1 FROM pg_database WHERE datname = $1",
    [config.dbName]
  );

  if (exists.rowCount === 0) {
    await adminPool.query(`CREATE DATABASE "${config.dbName}"`);
    console.log(`Created database ${config.dbName}`);
  }
};

const createTables = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      display_name TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS moods (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      mood TEXT NOT NULL,
      note TEXT,
      date DATE NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS journal_entries (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      content TEXT NOT NULL,
      anonymous BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      counselor_name TEXT NOT NULL,
      date DATE NOT NULL,
      time TEXT NOT NULL,
      status TEXT DEFAULT 'confirmed',
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS chat_transcripts (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      message TEXT NOT NULL,
      response TEXT NOT NULL,
      timestamp TIMESTAMPTZ DEFAULT NOW()
    )
  `);

  console.log("PostgreSQL database tables ensured");
};

const initDatabase = async () => {
  try {
    await createDatabaseIfMissing();
    await createTables();
  } catch (error) {
    console.error("Database initialization error:", error);
    process.exit(1);
  } finally {
    await adminPool.end();
  }
};

initDatabase();

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
