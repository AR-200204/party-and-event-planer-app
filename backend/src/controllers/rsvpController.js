const Guest = require('../models/Guest');
const Event = require('../models/Event');

exports.rsvp = async (req,res) => {
  const eventId = req.params.id;
  const { name, email, status='attending', guestsCount=1 } = req.body;
  const ev = await Event.findById(eventId);
  if(!ev) return res.status(404).json({ error: 'Event not found' });
  const g = await Guest.create({ eventId, name, email, status, guestsCount });
  res.status(201).json(g);
};
