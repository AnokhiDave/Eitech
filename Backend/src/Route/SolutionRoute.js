import express from "express";
import { getSolutions, updateSolutions } from "../Controller/SolutionController.js";

const router = express.Router();

router.get("/", getSolutions);
router.post("/", updateSolutions);

export default router;
