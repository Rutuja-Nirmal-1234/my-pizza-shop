// testDB.js
const mongoose = require("mongoose");
require("dotenv").config();

const testConnection = async () => {
  try {
    console.log("Connecting to MongoDB Atlas...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Success! MongoDB Atlas is connected successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Connection Failed!");
    console.error(error.message);
    process.exit(1);
  }
};

testConnection();