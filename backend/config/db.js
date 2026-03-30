const mongoose = require("mongoose");

/**
 * Connect to MongoDB using the connection string from environment variables.
 * Falls back to a local MongoDB instance if MONGO_URI is not set.
 */
const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || "mongodb://localhost:27017/nms";
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
