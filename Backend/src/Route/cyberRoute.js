import express from "express";
import { getCyberData, createCyberData } from "../Controller/cyberController.js";

const router = express.Router();

router.post("/cyber", createCyberData);
router.get("/cyber", getCyberData);

export default router;
