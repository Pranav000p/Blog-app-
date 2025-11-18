const mongoose = require('mongoose');
require("dotenv").config();


async function connectDB() {
  const mongoUri = process.env.DATABASE_URL || 'mongodb://127.0.0.1:27017/blog';
  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
}

module.exports = connectDB;







