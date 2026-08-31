const mongoose = require("mongoose");//import mongodb 
const connectDB = async () => {//connectDB A function that connects to MongoDB
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed");
    console.error("Error:", error.message);
  }
};
module.exports = connectDB;