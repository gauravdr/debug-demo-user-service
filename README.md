# User Service API — Debug Exercise

## The Exercise

This is a Node.js / Express user management service. **It is broken.** Your job is to make it work and make it safe to ship.

You have **60 minutes**. There are multiple categories of issues in this codebase:

1. **Crashes** — the service doesn't start, or routes throw on the happy path.
2. **Correctness** — endpoints respond, but return wrong data or skip steps they should not skip.
3. **Security** — endpoints work, but expose data, allow unauthorized actions, or accept input they shouldn't.
4. **Tests** — the suite fails. Some failures are real bugs; some tests need to be added.

We are interested in **how you work**, not just what you fix. Please think out loud:
- How do you triage what to fix first?
- How do you tell a symptom from a root cause?
- When you fix something, how do you know it's actually fixed?

## What you should do

1. Get the service running.
2. Get `npm test` to pass.
3. Find and fix as many issues as you can across the four categories above.
4. For each fix, be ready to explain:
   - What was the bug?
   - Why did it happen?
   - How would you prevent it in code review or CI?

You are **not** expected to finish everything. We would rather see two bugs fixed well, with clear reasoning, than ten rushed patches.

## Getting Started

```bash
npm install
```

Database and Redis:
```bash
createdb userdb
psql userdb < schema.sql
redis-server
```

Run:
```bash
npm start      # start the service
npm test       # run the test suite
npm run dev    # auto-reload
```

A starting point: `error.log` contains errors from a previous run. It is **not exhaustive** — fixing every line in `error.log` does not mean the service is correct or safe.

## What you can assume

- Node 18+, PostgreSQL 14+, Redis 6+ are installed and working.
- `.env` values are correct for your local environment (edit if needed).
- You may add, remove, or rewrite any file in `src/` or `tests/`.
- You may add dependencies if you justify them.
- You may use Google, docs, Stack Overflow. You may **not** paste the codebase into an LLM.

## API Surface

| Method | Endpoint | Auth |
|--------|----------|------|
| GET | /health | No |
| POST | /api/auth/login | No |
| POST | /api/auth/logout | Yes |
| POST | /api/auth/refresh | No |
| POST | /api/auth/reset-password | No |
| GET | /api/users | Yes |
| GET | /api/users/:id | Yes |
| POST | /api/users | No |
| PUT | /api/users/:id | Yes |
| DELETE | /api/users/:id | Yes |

## Database Schema

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(50) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Tech Stack

Node.js · Express · PostgreSQL · Redis · JWT · bcrypt · Joi · Winston · Jest · Supertest

## Submission

When you're done (or time is up):
1. `git add -A && git commit -m "candidate fixes"`
2. Walk us through your changes, your reasoning, and what you would do next with more time.
