import mongoose from "mongoose";
import db_name from "../constants.js";
async function connectDB() {
  try {
    const mongodbInstance = await mongoose.connect(
      `${process.env.mongoDBuri}/${db_name}`
    );
    console.log(
      "mongodb connected successfully DB host:",
      mongodbInstance.connection.host
    );
  } catch (error) {
    console.log("error connecting mongodb", error);
    process.exit(1);
  }
}

export { connectDB };
