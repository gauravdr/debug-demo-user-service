# User Service API

## Overview
A RESTful user management microservice built with Node.js, Express, PostgreSQL, and Redis. Handles user registration, JWT-based authentication, session management, and CRUD operations for user accounts.

## Features
- User registration and authentication
- JWT token-based auth with refresh tokens
- Password reset functionality
- Session management with Redis
- Role-based access control
- Comprehensive test coverage
- Input validation with Joi
- Secure password hashing with bcrypt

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

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Cache/Sessions**: Redis
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcrypt
- **Validation**: Joi
- **Testing**: Jest + Supertest
- **Logging**: Winston

## Development
```bash
# Run in development mode with auto-reload
npm run dev

# Run tests with coverage
npm test
```

## License
MIT
