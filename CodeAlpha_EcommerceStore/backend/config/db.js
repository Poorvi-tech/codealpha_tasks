const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { logger } = require('../utils/logger');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

async function connectDB() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    logger.warn('MONGO_URI is not defined. Please set it in your .env file.');
    return;
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    logger.info('MongoDB connected successfully');
  } catch (error) {
    logger.error(`MongoDB connection failed: ${error.message}`);
    throw error;
  }
}

module.exports = connectDB;
