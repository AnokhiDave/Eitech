import express from "express";
import { getTeam, addTeam } from "../Controller/TeamController.js";

const router = express.Router();

router.get("/", getTeam);
router.post("/", addTeam);

export default router;
