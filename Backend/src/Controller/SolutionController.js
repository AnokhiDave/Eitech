import Solution from "../Model/SolutionModel.js";

// GET all solutions (assuming single document)
export const getSolutions = async (req, res) => {
  try {
    const solutions = await Solution.findOne();
    res.json(solutions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch solutions" });
  }
};

// UPDATE/POST solutions
export const updateSolutions = async (req, res) => {
  try {
    const body = req.body;
    const solutions = await Solution.findOneAndUpdate({}, body, {
      new: true,
      upsert: true,
    });
    res.json(solutions);
  } catch (err) {
    res.status(500).json({ error: "Failed to update solutions" });
  }
};
