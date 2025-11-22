-- User Service Database Schema

DROP TABLE IF EXISTS users CASCADE;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(50) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at);

-- Test data (password: password123)
INSERT INTO users (email, password, name, role) VALUES 
('admin@example.com', '$2b$10$YKqH9.e5tNmKUxVGpO9ZwOyFpZGNVPfrD3H.LRrYwXsHfYdXpZf1m', 'Admin User', 'admin'),
('test@example.com', '$2b$10$YKqH9.e5tNmKUxVGpO9ZwOyFpZGNVPfrD3H.LRrYwXsHfYdXpZf1m', 'Test User', 'user'),
('john.doe@example.com', '$2b$10$YKqH9.e5tNmKUxVGpO9ZwOyFpZGNVPfrD3H.LRrYwXsHfYdXpZf1m', 'John Doe', 'user');
