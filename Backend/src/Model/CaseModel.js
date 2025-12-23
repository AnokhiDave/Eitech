import mongoose from "mongoose";

const CaseSchema = new mongoose.Schema({
  title: String,
  img: String,            // main image filename
  badge: [String],
  description: [String],  // array of paragraphs
  subtitle: [String],
  subtitleDescription: [String],
  benefits: [String],     // array of benefits
  finalSubtitle: [String],
  finalDescription: [String],
  progress: [             // array of progress items
    {
      name: String,
      value: Number       // percentage
    }
  ]
});

export default mongoose.model("Case", CaseSchema);