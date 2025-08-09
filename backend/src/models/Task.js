const mongoose = require('mongoose');
const TaskSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
  title: String,
  assigneeId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  dueDate: Date,
  status: { type: String, enum: ['todo','in-progress','done'], default: 'todo' }
}, { timestamps: true });
module.exports = mongoose.model('Task', TaskSchema);
