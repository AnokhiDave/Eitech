import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  image: { type: String, required: true }, // store image URL or file path
});

export default mongoose.model("Team", teamSchema);
