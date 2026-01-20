const pool = require('../config/db');

/**
 * Task Model - Database operations for tasks
 */
const Task = {
  /**
   * Create a new task for a user
   * @param {number} userId - User's ID
   * @param {string} title - Task title
   * @param {string} status - Task status (default: 'todo')
   * @returns {Promise<Object>} Created task object
   */
  async create(userId, title, status = 'todo') {
    const query = `
      INSERT INTO tasks (user_id, title, status)
      VALUES ($1, $2, $3)
      RETURNING id, user_id, title, status, created_at
    `;
    const values = [userId, title, status];
    const result = await pool.query(query, values);
    return result.rows[0];
  },

  /**
   * Get all tasks for a specific user
   * @param {number} userId - User's ID
   * @returns {Promise<Array>} Array of task objects
   */
  async findByUserId(userId) {
    const query = `
      SELECT id, user_id, title, status, created_at
      FROM tasks
      WHERE user_id = $1
      ORDER BY created_at DESC
    `;
    const result = await pool.query(query, [userId]);
    return result.rows;
  },

  /**
   * Get a single task by ID (only if it belongs to the user)
   * @param {number} taskId - Task ID
   * @param {number} userId - User's ID
   * @returns {Promise<Object|null>} Task object or null
   */
  async findByIdAndUser(taskId, userId) {
    const query = `
      SELECT id, user_id, title, status, created_at
      FROM tasks
      WHERE id = $1 AND user_id = $2
    `;
    const result = await pool.query(query, [taskId, userId]);
    return result.rows[0] || null;
  },

  /**
   * Count tasks for a user
   * @param {number} userId - User's ID
   * @returns {Promise<number>} Number of tasks
   */
  async countByUserId(userId) {
    const query = `
      SELECT COUNT(*) as count
      FROM tasks
      WHERE user_id = $1
    `;
    const result = await pool.query(query, [userId]);
    return parseInt(result.rows[0].count, 10);
  },
};

module.exports = Task;
