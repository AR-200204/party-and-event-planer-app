require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const eventsRoutes = require('./routes/events');
const rsvpRoutes = require('./routes/rsvp');
const tasksRoutes = require('./routes/tasks');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(cookieParser());

connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/events', rsvpRoutes); // /api/events/:id/rsvp
app.use('/api/events', tasksRoutes); // /api/events/:id/tasks

app.get('/', (req,res)=> res.send({ ok: true, msg: 'Party Planner API' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`Backend running on ${PORT}`));
