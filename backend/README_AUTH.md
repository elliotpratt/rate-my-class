# Auth / Users Setup

This documents how to set up user accounts using PostgreSQL and bcrypt.

## Files added
- `routes/auth.js` — `POST /api/auth/register` and `POST /api/auth/login` (uses `pg`)
- `.env` — set `PG_URI` or `DATABASE_URL` to your Postgres connection string

## Quick start
1. Install new dependencies in the `backend` folder:

```bash
cd backend
npm install pg bcrypt dotenv
```

2. Create a `.env` file in `backend` and set `PG_URI` to your Postgres connection string. Example:

```
PG_URI=postgresql://myuser:mypassword@localhost:5432/null_terminators
```

3. Start the backend server:

```bash
npm start
```

The auth endpoints are mounted at `/api/auth`.

## Example requests
Register a user:

```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"name":"Alice","email":"alice@example.com","password":"secret123"}'
```

Login:

```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"alice@example.com","password":"secret123"}'
```

Responses will include the user object without the password hash.

## Notes
- Passwords are hashed with `bcrypt` before storage.
- You can extend `auth.js` to issue JWTs or cookies after login if you want sessions.
- The code is defensive and returns appropriate status codes for common errors.
