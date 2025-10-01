
import mongoose from "mongoose";

export const connectDB = (uri) =>
  mongoose
    .connect(uri)
    .then(() => {
      console.log(`Connected with DB`);
    })
    .catch((e) => console.log(e));

