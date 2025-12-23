import Cyber from "../Model/CyberModel.js";

export const createCyberData = async (req, res) => {
  try {
    console.log("POST HIT"); // DEBUG
    const cyber = new Cyber(req.body);
    await cyber.save();
    res.status(201).json(cyber);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCyberData = async (req, res) => {
  try {
    const data = await Cyber.findOne();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
