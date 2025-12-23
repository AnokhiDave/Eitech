import express from "express";
import { getCases, getCaseById, createCase } from "../Controller/CaseController.js";

const router = express.Router();

router.get("/", getCases);
router.get("/:id", getCaseById); // <--- new route for single case
router.post("/", createCase); // ✅ add POST route

export default router;