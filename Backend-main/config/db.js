const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log("MONGO_URI:", process.env.MONGO_URI);
    console.log("DB_NAME:", process.env.DB_NAME);

    if (!process.env.MONGO_URI) {
      throw new Error(" MONGO_URI is not defined in .env file");
    }

    await mongoose.connect(process.env.MONGO_URI, {
      dbName: process.env.DB_NAME,
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(" connected");
  } catch (err) {
    console.error(" Error in connection:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
