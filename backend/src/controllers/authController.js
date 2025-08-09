const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req,res) => {
  const { name, email, password } = req.body;
  if(!name||!email||!password) return res.status(400).json({ error: 'Missing fields' });
  const existing = await User.findOne({ email });
  if(existing) return res.status(400).json({ error: 'Email exists' });
  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash: hash });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
  res.json({ user: { id: user._id, name: user.name, email: user.email }, token });
};

exports.login = async (req,res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if(!user) return res.status(400).json({ error: 'Invalid' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if(!ok) return res.status(400).json({ error: 'Invalid' });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
  res.json({ user: { id: user._id, name: user.name, email: user.email }, token });
};

exports.me = async (req,res) => {
  const user = await User.findById(req.userId).select('-passwordHash');
  res.json({ user });
};
