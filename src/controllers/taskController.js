const Task = require('../models/Task');

/**
 * Task Controller - Handles task operations
 */
const taskController = {
  /**
   * Create a new task
   * POST /api/tasks
   */
  async createTask(req, res) {
    try {
      const { title, status } = req.body;
      const userId = req.user.id;

      // Create task with default status 'todo' if not provided
      const task = await Task.create(userId, title, status || 'todo');

      res.status(201).json({
        success: true,
        message: 'Task created successfully.',
        data: {
          task,
        },
      });
    } catch (error) {
      console.error('Create task error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error while creating task.',
      });
    }
  },

  /**
   * Get all tasks for the authenticated user
   * GET /api/tasks
   */
  async getTasks(req, res) {
    try {
      const userId = req.user.id;

      const tasks = await Task.findByUserId(userId);
      const count = await Task.countByUserId(userId);

      res.status(200).json({
        success: true,
        data: {
          tasks,
          count,
        },
      });
    } catch (error) {
      console.error('Get tasks error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error while fetching tasks.',
      });
    }
  },

  /**
   * Get a single task by ID
   * GET /api/tasks/:id
   */
  async getTaskById(req, res) {
    try {
      const taskId = parseInt(req.params.id, 10);
      const userId = req.user.id;

      if (isNaN(taskId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid task ID.',
        });
      }

      const task = await Task.findByIdAndUser(taskId, userId);

      if (!task) {
        return res.status(404).json({
          success: false,
          message: 'Task not found.',
        });
      }

      res.status(200).json({
        success: true,
        data: {
          task,
        },
      });
    } catch (error) {
      console.error('Get task by ID error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error while fetching task.',
      });
    }
  },
};

module.exports = taskController;
