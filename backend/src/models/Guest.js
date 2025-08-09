const mongoose = require('mongoose');
const GuestSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  email: String,
  status: { type: String, enum: ['invited','attending','declined','maybe'], default: 'invited' },
  guestsCount: { type: Number, default: 1 }
}, { timestamps: true });
module.exports = mongoose.model('Guest', GuestSchema);
