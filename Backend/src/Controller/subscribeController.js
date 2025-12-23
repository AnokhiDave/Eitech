import Subscribe from "../Model/subscribeModel.js";

export const subscribeUser = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) return res.status(400).json({ message: "Email is required" });

    // Check if email already exists
    const existing = await Subscribe.findOne({ email });
    if (existing)
      return res.status(409).json({ message: "Email already subscribed!" });

    const newSubscribe = new Subscribe({ email });
    await newSubscribe.save();

    res.status(201).json({ message: "Subscription successful!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
