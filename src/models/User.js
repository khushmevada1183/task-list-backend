const pool = require('../config/db');

/**
 * User Model - Database operations for users
 */
const User = {
  /**
   * Create a new user
   * @param {string} email - User's email
   * @param {string} hashedPassword - Hashed password
   * @returns {Promise<Object>} Created user object
   */
  async create(email, hashedPassword) {
    const query = `
      INSERT INTO users (email, password)
      VALUES ($1, $2)
      RETURNING id, email, created_at
    `;
    const values = [email, hashedPassword];
    const result = await pool.query(query, values);
    return result.rows[0];
  },

  /**
   * Find user by email
   * @param {string} email - User's email
   * @returns {Promise<Object|null>} User object or null
   */
  async findByEmail(email) {
    const query = `
      SELECT id, email, password, created_at
      FROM users
      WHERE email = $1
    `;
    const result = await pool.query(query, [email]);
    return result.rows[0] || null;
  },

  /**
   * Find user by ID
   * @param {number} id - User's ID
   * @returns {Promise<Object|null>} User object or null
   */
  async findById(id) {
    const query = `
      SELECT id, email, created_at
      FROM users
      WHERE id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  },

  /**
   * Check if email already exists
   * @param {string} email - Email to check
   * @returns {Promise<boolean>} True if exists
   */
  async emailExists(email) {
    const query = `
      SELECT EXISTS(SELECT 1 FROM users WHERE email = $1) as exists
    `;
    const result = await pool.query(query, [email]);
    return result.rows[0].exists;
  },
};

module.exports = User;
