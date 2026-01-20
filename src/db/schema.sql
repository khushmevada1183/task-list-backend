-- Task List Application Database Schema
-- PostgreSQL

-- Drop tables if they exist (for clean setup)
-- DROP TABLE IF EXISTS tasks;
-- DROP TABLE IF EXISTS users;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index on users email for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Tasks Table
CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(500) NOT NULL,
    status VARCHAR(20) DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'done')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index on tasks user_id for faster lookups
CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON tasks(user_id);

-- Sample queries (for reference):

-- Insert a user:
-- INSERT INTO users (email, password) VALUES ('user@example.com', 'hashed_password');

-- Insert a task:
-- INSERT INTO tasks (user_id, title, status) VALUES (1, 'Complete project', 'todo');

-- Get all tasks for a user:
-- SELECT * FROM tasks WHERE user_id = 1 ORDER BY created_at DESC;
