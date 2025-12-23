import Testimonial from "../Model/TestimonialModel.js";

// Add new testimonial
export const addTestimonial = async (req, res) => {
  try {
    const { name, designation, message, company, rating } = req.body;
    const avatar = req.file ? `/uploads/${req.file.filename}` : null;

    const testimonial = await Testimonial.create({
      name,
      designation,
      message,
      company,
      rating,
      avatar,
    });

    res.status(201).json({ success: true, testimonial });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "😂 😂 😂 Error submitting review" });
  }
};

// Get all testimonials
export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, testimonials });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
