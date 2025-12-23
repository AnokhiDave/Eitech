import mongoose from "mongoose";

const TestimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  designation: { type: String, required: true },
  message: { type: String, required: true },
  company: { type: String },
  rating: { type: Number, default: 5 },
  avatar: { type: String }, // URL of the profile image
}, { timestamps: true });

export default mongoose.model("Testimonial", TestimonialSchema);
