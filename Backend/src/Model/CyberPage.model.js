import mongoose from "mongoose";

const CyberPageSchema = new mongoose.Schema(
  {
    header: {
      title: { type: String, required: true },
      breadcrumb: { type: String, required: true },
      bannerImage: { type: String }
    },

    mainSection: {
      title: { type: String },
      description: { type: String },
      image: { type: String }
    },

    features: [
      {
        type: String
      }
    ],

    infoBox: {
      title: { type: String },
      description: { type: String }
    },

    bottomImages: [
      {
        type: String
      }
    ],

    approach: {
      title: { type: String },
      description: { type: String }
    }
  },
  { timestamps: true }
);

export default mongoose.model("CyberPage", CyberPageSchema);
