import WorkArea from "../Model/workArea.model.js";

/* GET WORK AREA */
export const getWorkArea = async (req, res) => {
  try {
    const data = await WorkArea.findOne();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to load work area data" });
  }
};

/* CREATE / UPDATE WORK AREA */
export const upsertWorkArea = async (req, res) => {
  try {
    const data = await WorkArea.findOneAndUpdate(
      {},
      req.body,
      { upsert: true, new: true }
    );
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to save work area data" });
  }
};
