
import mongoose from "mongoose";
async function connectDb() {
  try {
    // connection string
    await mongoose.connect(process.env.DB_CONNECTION);
    console.log(`Mongodb connected!`);
  } catch (error) {
    console.log(
      `Error while connecting with mongodb via mongoose: ${error.message}`
    );
    return;
  }
}

export default connectDb;
