import Case from "../Model/CaseModel.js";

// GET all cases
export const getCases = async (req, res) => {
  try {
    const cases = await Case.find();
    res.json(cases);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET a single case by ID
export const getCaseById = async (req, res) => {
  try {
    const singleCase = await Case.findById(req.params.id);
    if (!singleCase) return res.status(404).json({ message: "Case not found" });
    res.json(singleCase);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST a new case
export const createCase = async (req, res) => {
  try {
    const newCase = new Case({
      title: req.body.title,
      img: req.body.img,
      badge: req.body.badge || "#CloudFlex Solution",
      description: req.body.description || [],
      subtitle: req.body.subtitle || [],
      subtitleDescription: req.body.subtitleDescription || [],
      finalSubtitle: req.body.finalSubtitle || [],
      finalDescription: req.body.finalDescription || [],
      benefits: req.body.benefits || [],
      progress: req.body.progress || []
    });
    const savedCase = await newCase.save();
    res.status(201).json(savedCase);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};