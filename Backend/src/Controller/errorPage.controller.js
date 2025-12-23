import ErrorPage from "../Model/errorPage.model.js";

/* GET 404 PAGE DATA */
export const getErrorPage = async (req, res) => {
  try {
    const data = await ErrorPage.findOne();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to load 404 page data" });
  }
};

/* CREATE / UPDATE 404 PAGE DATA */
export const upsertErrorPage = async (req, res) => {
  try {
    const data = await ErrorPage.findOneAndUpdate(
      {},
      req.body,
      { upsert: true, new: true }
    );
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to save 404 page data" });
  }
};
