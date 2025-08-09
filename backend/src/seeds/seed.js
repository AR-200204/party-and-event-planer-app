require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Event = require('../models/Event');

async function seed(){
  await connectDB();
  await User.deleteMany({});
  await Event.deleteMany({});

  const alice = await User.create({ name:'Alice Organizer', email:'alice@example.com', passwordHash: '$2b$10$aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa' });
  const bob = await User.create({ name:'Bob Guest', email:'bob@example.com', passwordHash: '$2b$10$bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb' });

  await Event.create({ organizerId: alice._id, title: 'Sample Rooftop Party', description:'Bring snacks and friends!', venue:'Rooftop Bar', startAt: new Date(Date.now()+86400000), endAt: new Date(Date.now()+90000000), capacity: 80 });
  console.log('Seed complete');
  process.exit(0);
}
seed();
