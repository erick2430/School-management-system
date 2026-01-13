const mongoose = require('mongoose');

console.log("Mongo URI:", process.env.MONGO_URI); // DEBUG

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI); // <-- remove options
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;

