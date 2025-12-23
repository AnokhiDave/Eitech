import mongoose from "mongoose";

const errorPageSchema = new mongoose.Schema(
  {
    title: String,
    breadcrumb: String,
    heading: String,
    description: String,
    buttonText: String,

    images: {
      bg: String,
      main: String,
      decorHand: String,
      decorGlobe: String,
      decorStar: String,
      decorLight: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("ErrorPage", errorPageSchema);
