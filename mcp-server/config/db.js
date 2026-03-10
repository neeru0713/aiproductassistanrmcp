const mongoose = require("mongoose");

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ai-product-assistant";

/**
 * Separate MongoDB connection helper for the MCP server process.
 */
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`MCP server connected to MongoDB: ${mongoose.connection.host}`);
  } catch (error) {
    console.error(`MCP MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
