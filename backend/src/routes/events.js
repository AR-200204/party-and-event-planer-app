const express = require('express');
const router = express.Router();
const { listEvents, createEvent, getEvent, updateEvent, deleteEvent } = require('../controllers/eventsController');
const { authMiddleware } = require('../utils/auth');

router.get('/', listEvents);
router.post('/', authMiddleware, createEvent);
router.get('/:id', getEvent);
router.put('/:id', authMiddleware, updateEvent);
router.delete('/:id', authMiddleware, deleteEvent);

module.exports = router;
