const express = require('express');
const router = express.Router();
const { listTasks, createTask, updateTask } = require('../controllers/tasksController');

router.get('/:id/tasks', listTasks);
router.post('/:id/tasks', createTask);
router.put('/:id/tasks/:taskId', updateTask);

module.exports = router;
