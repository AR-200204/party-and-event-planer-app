const express = require('express');
const router = express.Router();
const { rsvp } = require('../controllers/rsvpController');

// POST /api/events/:id/rsvp
router.post('/:id/rsvp', rsvp);

module.exports = router;
