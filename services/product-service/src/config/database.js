
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Product MongoDB connected successfully");
  } catch (error) {
    console.error(
      "Product MongoDB connection failed:",
      error.message
    );

    throw error;
  }
};

export default connectDB;
