import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true
    },

    slug: {
      type: String,
      unique: true,
      lowercase: true
    },

    icon: String,

    shortDescription: String,

    mainImage: String,

    description: String,

    features: {
      type: [String],
      default: []
    },

    infoTitle: String,
    infoDescription: String,

    bottomImages: {
      type: [String],
      default: []
    },

    approachTitle: String,
    approachDescription: String
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
