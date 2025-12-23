import Team from "../Model/TeamModel.js";

// GET all team members
export const getTeam = async (req, res) => {
  try {
    const team = await Team.find();
    res.json(team);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ADD a team member
export const addTeam = async (req, res) => {
  try {
    const newMember = await Team.create(req.body);
    res.json(newMember);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
