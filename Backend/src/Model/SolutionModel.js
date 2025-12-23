import mongoose from "mongoose";

const SolutionSchema = new mongoose.Schema({
  title: String,
  description: String,
  stats: [
    {
      label: String,
      percentage: Number
    }
  ],
  images: {
    mainLarge: String,   // URL for main large image
    mainSmall: String,   // URL for main small image
  }
});

export default mongoose.model("Solution", SolutionSchema);
