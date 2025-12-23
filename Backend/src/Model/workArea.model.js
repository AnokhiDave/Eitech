import mongoose from "mongoose";

const stepSchema = new mongoose.Schema({
  number: String,
  title: String,
  description: String,
  boxClass: String,     // step-box1, step-box2 etc
  numberClass: String   // step-number1 etc
});

const workAreaSchema = new mongoose.Schema(
  {
    topLabel: String,
    titleLine1: String,
    titleLine2: String,

    images: {
      background: String,
      main: String,
      elements: [String]
    },

    steps: [stepSchema]
  },
  { timestamps: true }
);

export default mongoose.model("WorkArea", workAreaSchema);
