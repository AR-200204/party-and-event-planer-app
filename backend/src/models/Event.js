const mongoose = require('mongoose');
const EventSchema = new mongoose.Schema({
  organizerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: { type: String, required: true },
  description: String,
  venue: String,
  startAt: Date,
  endAt: Date,
  capacity: Number,
  priceCents: { type: Number, default: 0 },
  images: [String],
  tags: [String]
}, { timestamps: true });
module.exports = mongoose.model('Event', EventSchema);
