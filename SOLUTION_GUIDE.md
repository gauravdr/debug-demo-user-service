# SOLUTION GUIDE - Interviewer Only

## Complete Bug List & Solutions

### 🔴 Critical (Blocking Startup)

1. **Wrong PostgreSQL Package**
   - File: `package.json`, `server.js:2`
   - Bug: Using `postgresql` instead of `pg`
   - Fix: Change to `"pg": "^8.8.0"` in package.json
   - Time: 2-3 min

2. **Missing Body Parser**
   - File: `server.js:40`
   - Bug: `express.json()` commented out
   - Fix: Uncomment `app.use(express.json())`
   - Time: 1-2 min

3. **Missing Environment Variables**
   - File: `.env`
   - Bug: Missing DB_PASSWORD, REDIS_PORT
   - Fix: Add `DB_PASSWORD=password` and `REDIS_PORT=6379`
   - Time: 2 min

### 🟡 Async/Promise Issues

4. **Redis Connection Not Awaited**
   - File: `server.js:37`
   - Bug: Not awaiting `redisClient.connect()`
   - Fix: Make async IIFE or handle in startup
   - Time: 3-5 min

5. **Missing Await on Redis Get**
   - File: `routes/users.js:13`
   - Bug: `redisClient.get()` not awaited
   - Fix: Add `await`
   - Time: 1 min

6. **Missing Await on Cache Clear**
   - File: `routes/users.js:71`
   - Bug: `redisClient.del()` not awaited
   - Fix: Add `await`
   - Time: 1 min

### 🚨 Security Vulnerabilities

7. **SQL Injection**
   - File: `routes/users.js:35`
   - Bug: Direct string concatenation in query
   - Fix: `pool.query('SELECT * FROM users WHERE id = $1', [id])`
   - Severity: CRITICAL
   - Time: 2-3 min

8. **Weak Password Hashing**
   - File: `routes/users.js:64`
   - Bug: Only 5 bcrypt rounds
   - Fix: Use 10+ rounds
   - Time: 1 min

9. **Weak JWT Secret**
   - File: `.env:15`
   - Bug: JWT_SECRET='secret123'
   - Fix: Generate strong secret
   - Time: 1 min

10. **No JWT Expiration**
    - File: `routes/auth.js:31-33`
    - Bug: Token never expires
    - Fix: Add `{ expiresIn: '24h' }`
    - Time: 2 min

11. **Password Hash Exposed**
    - File: `routes/auth.js:36-42`, `routes/users.js:42`
    - Bug: Sending password to client
    - Fix: Exclude from response
    - Time: 2 min

12. **Timing Attack**
    - File: `routes/auth.js:19-27`
    - Bug: Different errors reveal user existence
    - Fix: Use generic "Invalid credentials"
    - Time: 3-5 min

### 🔓 Authorization Issues

13. **Missing Authorization**
    - File: `routes/users.js:82-99`
    - Bug: Any user can update any user
    - Fix: Check `req.user.id === id`
    - Time: 3-5 min

14. **Broken Password Reset**
    - File: `routes/auth.js:73-91`
    - Bug: No verification required
    - Fix: Implement reset token flow
    - Time: 5-10 min

15. **JWT Refresh Vulnerability**
    - File: `routes/auth.js:51-64`
    - Bug: Using decode instead of verify
    - Fix: Use `jwt.verify()`
    - Time: 2 min

### 🐛 Logic Errors

16. **Wrong Export Name**
    - File: `validators/userValidator.js:24`
    - Bug: Exporting as `validateUpdate`
    - Fix: Export as `validateUserUpdate`
    - Time: 1 min

## Evaluation Rubric

### Junior SDE (5-6 bugs)
- **Excellent**: Fixes startup bugs + 2-3 others
- **Good**: Fixes all startup bugs
- **Needs Work**: Struggles with basic debugging

### Mid-Level SDE (8-10 bugs)
- **Excellent**: Startup + async + security bugs
- **Good**: Startup + some security issues
- **Needs Work**: Only obvious bugs

### Senior SDE (12-15 bugs)
- **Excellent**: Identifies all, fixes most, documents security
- **Good**: Fixes critical + security, sees design issues
- **Needs Work**: Misses key vulnerabilities

## Progressive Hints

### Stuck on Startup?
1. "Check the package names carefully"
2. "Look at middleware setup"
3. "Review all environment variables"

### Missing Async Bugs?
1. "Are all promises handled?"
2. "Check Redis operations"

### Missing Security?
1. "How is user input used in queries?"
2. "What data goes to the client?"
3. "Check authentication flow"

## Time Management
- 0-10 min: Startup bugs (1-3)
- 10-20 min: Async issues (4-6)
- 20-35 min: Security (7-12)
- 35-45 min: Remaining + discussion

## Discussion Questions
1. What other security measures would you add?
2. How would you properly invalidate JWTs?
3. What monitoring would you implement?
4. How would you test these fixes?
5. What architectural improvements?

## Red Flags 🚩
- Doesn't read error messages
- Random changes without understanding
- Ignores security issues
- No systematic approach
- Doesn't test fixes

## Green Flags ✅
- Reads logs carefully
- Systematic debugging
- Tests each fix
- Recognizes security implications
- Suggests preventive measures
- Good questions
