import FAQ from "../Model/faqModel.js";

// Get all FAQs
export const getAllFAQs = async (req, res) => {
  try {
    const faqs = await FAQ.find();
    res.json(faqs);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Get FAQs by category
export const getFAQsByCategory = async (req, res) => {
  const { category } = req.params;
  try {
    const faqs = await FAQ.find({ category });
    res.json(faqs);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Create a single FAQ
export const createFAQ = async (req, res) => {
  const { question, answer, category } = req.body;
  if (!question || !answer || !category) {
    return res.status(400).json({ message: "All fields are required: question, answer, category" });
  }
  try {
    const newFAQ = await FAQ.create({ question, answer, category });
    res.status(201).json(newFAQ);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Create multiple FAQs at once
export const createMultipleFAQs = async (req, res) => {
  const faqs = req.body;
  if (!Array.isArray(faqs) || faqs.length === 0) {
    return res.status(400).json({ message: "Body must be a non-empty array of FAQs" });
  }
  for (const faq of faqs) {
    if (!faq.question || !faq.answer || !faq.category) {
      return res.status(400).json({ message: "Each FAQ must have question, answer, and category" });
    }
  }
  try {
    const newFAQs = await FAQ.insertMany(faqs);
    res.status(201).json(newFAQs);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
