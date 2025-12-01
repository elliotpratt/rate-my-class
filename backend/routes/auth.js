import express from 'express';
import bcrypt from 'bcrypt';
import pkg from 'pg';
const { Pool } = pkg;

const router = express.Router();

// PostgreSQL connection: set `PG_URI` or `DATABASE_URL` in your environment.
const pool = new Pool({ connectionString: process.env.PG_URI || process.env.DATABASE_URL });

// Ensure users table exists
(async function ensureUsersTable() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    // console.log('users table ensured');
  } catch (err) {
    console.error('Error ensuring users table:', err);
  }
})();

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'name, email and password are required' });
    }

    const cleanEmail = email.toLowerCase().trim();
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [cleanEmail]);
    if (existing.rows.length) return res.status(409).json({ error: 'User with that email already exists' });

    const passwordHash = await bcrypt.hash(password, 10);
    const insert = await pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email, created_at',
      [name.trim(), cleanEmail, passwordHash]
    );

    const user = insert.rows[0];
    res.status(201).json({ user });
  } catch (err) {
    console.error('register error', err);
    res.status(500).json({ error: 'internal server error' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'email and password required' });

    const cleanEmail = email.toLowerCase().trim();
    const result = await pool.query('SELECT id, name, email, password_hash, created_at FROM users WHERE email = $1', [cleanEmail]);
    const user = result.rows[0];
    if (!user) return res.status(401).json({ error: 'invalid credentials' });

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: 'invalid credentials' });

    // remove password_hash before sending
    const { password_hash, ...safe } = user;
    res.json({ user: safe });
  } catch (err) {
    console.error('login error', err);
    res.status(500).json({ error: 'internal server error' });
  }
});

export default router;
