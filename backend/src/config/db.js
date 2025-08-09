const mongoose = require('mongoose');
module.exports = async function connectDB(){
  try{
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/party_planner');
    console.log('MongoDB connected');
  }catch(err){
    console.error(err);
    process.exit(1);
  }
}
