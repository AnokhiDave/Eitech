import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema(
  {
    title: String,
    slug: { type: String, unique: true },

    badge: String,
    date: String,
    commentsCount: { type: Number, default: 0 },

    mainImage: String,        // "/Uploads/Blog/blog-img1.png"
    images: [String],         // grid images
    
    videoImage: String,       // video thumbnail
    videoTitle: String,
    videoDescription: [String],


    description: [String],    // paragraphs

    sectionTitle: String,
    sectionContent: [String],

    tags: [String],
  },
  { timestamps: true }
);

export default mongoose.model("Blog", BlogSchema);