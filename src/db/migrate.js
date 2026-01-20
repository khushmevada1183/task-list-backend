require('dotenv').config();

const pool = require('../config/db');

/**
 * Database Migration Script
 * Creates the users and tasks tables
 */
const migrate = async () => {
  try {
    console.log('🔄 Starting database migration...\n');

    // Create users table
    const createUsersTable = `
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    await pool.query(createUsersTable);
    console.log('✅ Users table created successfully');

    // Create index on users email
    const createUsersEmailIndex = `
      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
    `;

    await pool.query(createUsersEmailIndex);
    console.log('✅ Index on users.email created successfully');

    // Create tasks table
    const createTasksTable = `
      CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(500) NOT NULL,
        status VARCHAR(20) DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'done')),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    await pool.query(createTasksTable);
    console.log('✅ Tasks table created successfully');

    // Create index on tasks user_id
    const createTasksUserIdIndex = `
      CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON tasks(user_id);
    `;

    await pool.query(createTasksUserIdIndex);
    console.log('✅ Index on tasks.user_id created successfully');

    console.log('\n🎉 Database migration completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    process.exit(1);
  }
};

migrate();
