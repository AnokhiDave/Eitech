import mongoose from "mongoose";

const AboutSchema = new mongoose.Schema({
  badge: String,
  title: String,
  description: String,
  experienceYears: String,
  experienceText: String,
  stats: [
    {
      percentage: Number,
      label: String
    }
  ],
  quote: String,
  image1: String,  // just store filename or full URL
  image2: String,
  image3: String
});

export default mongoose.model("About", AboutSchema);
