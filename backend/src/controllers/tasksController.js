const Task = require('../models/Task');

exports.listTasks = async (req,res) => {
  const tasks = await Task.find({ eventId: req.params.id });
  res.json(tasks);
};

exports.createTask = async (req,res) => {
  const data = req.body;
  data.eventId = req.params.id;
  const t = await Task.create(data);
  res.status(201).json(t);
};

exports.updateTask = async (req,res) => {
  const t = await Task.findByIdAndUpdate(req.params.taskId, req.body, { new: true });
  res.json(t);
};
