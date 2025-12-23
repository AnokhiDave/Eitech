import mongoose from "mongoose";

const cyberSchema = new mongoose.Schema({
  title: String,
  description: String,
  features: [String],
  infoTitle: String,
  infoDescription: String,
  approachTitle: String,
  approachDescription: String,
  mainImage: String,
  bottomImages: [String]
});

export default mongoose.model("Cyber", cyberSchema);
