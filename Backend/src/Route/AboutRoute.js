import express from "express";
import { getAbout, updateAbout } from "../Controller/AboutController.js";

const router = express.Router();

// GET About
router.get("/", getAbout);

// POST/PUT About (send image filenames as text)
router.post("/", updateAbout);

export default router;
