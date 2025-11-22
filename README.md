# User Service - Debugging Exercise

## Overview
You've been asked to fix a user management microservice that's failing in staging. The service handles user registration, authentication, and CRUD operations but has multiple issues preventing it from working correctly.

## Your Task
**Time: 45 minutes**

1. Get the service running
2. Identify and fix as many bugs as possible
3. Ensure tests pass
4. Document any security concerns

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Set up PostgreSQL database:
```bash
createdb userdb
psql userdb < schema.sql
```

3. Start Redis:
```bash
redis-server
```

4. Start the service:
```bash
npm start
```

5. Run tests:
```bash
npm test
```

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

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | /health | Health check | No |
| POST | /api/auth/login | User login | No |
| POST | /api/auth/logout | User logout | Yes |
| POST | /api/auth/refresh | Refresh token | No |
| POST | /api/auth/reset-password | Reset password | No |
| GET | /api/users | List all users | Yes |
| GET | /api/users/:id | Get user by ID | Yes |
| POST | /api/users | Create new user | No |
| PUT | /api/users/:id | Update user | Yes |
| DELETE | /api/users/:id | Delete user | Yes |

## Reported Issues
- Service fails to start
- Cannot register new users
- Authentication broken
- API endpoints returning 500 errors
- Security vulnerabilities reported
- Tests failing

## Evaluation Criteria
- Problem-solving approach
- Bug identification skills
- Code quality
- Security awareness
- Testing methodology
- Communication

## Tips
- Check error logs first
- Test each fix before moving on
- Focus on critical bugs first
- Document bugs you find but can't fix

Good luck!
