# Backend → Database Verification & Testing

This document collects the exact steps and commands to verify that the backend can connect to PostgreSQL, create the users table, and that the register/login endpoints work.

Place this file in `backend/` and follow the steps below locally.

---

## 1) Prerequisites
- PostgreSQL installed and running locally (or a reachable managed Postgres instance).
- `node` / `npm` and project dependencies installed (`npm install` inside `backend/`).
- `backend/.env` configured with `PG_URI` (see examples below).

## 2) Ensure Postgres is running
Homebrew-managed Postgres (macOS):
```bash
brew services start postgresql@14
brew services list | grep postgresql
```

Quick port checks:
```bash
lsof -i :5432
nc -vz 127.0.0.1 5432
```

If `nc` reports connection succeeded and `lsof` shows `postgres` listening, Postgres is up.

## 3) Create the project database
Create a database named `null_terminators` (owned by current OS user):
```bash
# quick command (uses your OS user as owner)
createdb null_terminators
```

If you prefer to specify a role or the command errors, connect to the `postgres` maintenance DB explicitly:
```bash
psql -d postgres -c "CREATE DATABASE null_terminators;"
```

Verify the database exists:
```bash
psql -d postgres -c "\l"
# OR
psql -d null_terminators -c "SELECT current_database();"
```

## 4) Create or adjust a DB role (optional)
If your `backend/.env` uses a specific user (example `myuser:mypassword`), create that user and make it owner:
```bash
# create role if missing (safe; won't error if role exists with DO block)
psql -d postgres -c "DO $$ BEGIN IF NOT EXISTS (SELECT FROM pg_catalog.pg_roles WHERE rolname = 'myuser') THEN CREATE ROLE myuser WITH LOGIN PASSWORD 'mypassword'; END IF; END $$;"

# make myuser owner of the DB
psql -d postgres -c "ALTER DATABASE null_terminators OWNER TO myuser;"
```

## 5) Set `PG_URI` in `backend/.env`
Create or edit `backend/.env` with your connection string. Examples:

- connect as explicit user:
```
PG_URI=postgresql://myuser:mypassword@localhost:5432/null_terminators
```
- connect as OS user (no password):
```
PG_URI=postgresql://localhost:5432/null_terminators
```

Make sure `.env` is ignored in git (it should already be in `.gitignore`).

## 6) Start the backend and watch logs
From the `backend/` folder:
```bash
cd backend
npm start
```

Expected startup output:
- `server running on 4000`
- no Postgres connection errors (no "database does not exist" or `ECONNREFUSED`).

If you see `Error ensuring users table: ...` the process attempted to run `CREATE TABLE` but couldn't connect: confirm `PG_URI` and DB availability.

## 7) Test the auth endpoints (register & login)
Register a user (curl example):
```bash
curl -i -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"Password123"}'
```

Expected:
- HTTP 201 Created
- JSON body with `user` object (fields: `id`, `name`, `email`, `created_at`) — password hash should NOT be returned.

Login with the same credentials:
```bash
curl -i -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Password123"}'
```

Expected:
- HTTP 200 OK
- JSON body with `user` object (no password hash). If credentials wrong, you will receive HTTP 401.

## 8) Inspect the `users` table directly
To see rows and verify the password was stored as a hash (bcrypt):
```bash
psql -d null_terminators -c "SELECT id, name, email, created_at FROM users;"
psql -d null_terminators -c "SELECT id, email, password_hash FROM users;"
```

`password_hash` should contain a bcrypt hash (starts with `$2b$` or similar).

## 9) Troubleshooting
- `ECONNREFUSED 127.0.0.1:5432`: Postgres is not running, or is listening on a different host/port. Start Postgres and re-check `lsof`/`nc`.
- `database "daveragari" does not exist`: `PG_URI` wasn't set (defaults to OS user). Set `PG_URI` in `.env` or create DB named after your OS user.
- `permission denied` or authentication errors: ensure DB user exists and password is correct. Use `psql -d postgres -c "\du"` to list roles.
- `curl` exit code 7: connection refused — backend not running or wrong port. Start backend and ensure it's listening on 4000.

## 10) Docker-based alternative (quick local DB)
If you prefer, run Postgres in Docker:
```bash
docker run --name nt-postgres -e POSTGRES_USER=myuser -e POSTGRES_PASSWORD=mypassword -e POSTGRES_DB=null_terminators -p 5432:5432 -d postgres
```
Then set `PG_URI` accordingly and start backend.

## 11) See db
psql -d null_terminators -c "SELECT id, name, email, created_at FROM users;"

## 12) Delete user
psql -d null_terminators -c "DELETE FROM users WHERE email = 'test@example.com' RETURNING id, email;"
---

Save this file for future reference. If any command fails, copy the exact error output and paste it into your issue or here for help.
