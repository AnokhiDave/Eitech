import About from "../Model/AboutModel.js";

export const getAbout = async (req, res) => {
  try {
    const about = await About.findOne();
    res.json(about);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch about" });
  }
};

export const updateAbout = async (req, res) => {
  try {
    // Expect frontend to send image filenames
    const body = req.body;

    const about = await About.findOneAndUpdate({}, body, {
      new: true,
      upsert: true,
    });

    res.json(about);
  } catch (err) {
    res.status(500).json({ error: "Failed to update about" });
  }
};
