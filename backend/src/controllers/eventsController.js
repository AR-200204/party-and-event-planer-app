const Event = require('../models/Event');

exports.listEvents = async (req,res) => {
  const events = await Event.find().sort({ startAt: 1 }).limit(200);
  res.json(events);
};

exports.createEvent = async (req,res) => {
  const data = req.body;
  data.organizerId = req.userId;
  const ev = await Event.create(data);
  res.status(201).json(ev);
};

exports.getEvent = async (req,res) => {
  const ev = await Event.findById(req.params.id);
  if(!ev) return res.status(404).json({ error: 'Not found' });
  res.json(ev);
};

exports.updateEvent = async (req,res) => {
  const updated = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

exports.deleteEvent = async (req,res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
};
