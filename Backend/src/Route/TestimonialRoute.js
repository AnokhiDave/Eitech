import express from "express";
import { addTestimonial, getTestimonials } from "../Controller/TestimonialController.js";
import { upload } from "../Config/multer.js";

const router = express.Router();

// Upload single file for avatar
router.post("/", upload.single("avatar"), addTestimonial);
router.get("/", getTestimonials);

export default router;
