const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const connecting = await mongoose.connect(process.env.MONGO_URI);
    // connection.host deb yozilishi shart uka!
    console.log(`🍃 Mongo DB connected: ${connecting.connection.host}`);
  } catch (error) {
    console.error(`❌ Bazaga ulanishda xatolik yuz berdi: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
