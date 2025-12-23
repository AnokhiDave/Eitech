import express from "express";
import { getAllFAQs, getFAQsByCategory, createFAQ, createMultipleFAQs } from "../Controller/faqController.js";

const router = express.Router();

router.get("/", getAllFAQs);
router.get("/:category", getFAQsByCategory);
router.post("/", createFAQ);
router.post("/bulk", createMultipleFAQs);

export default router;
