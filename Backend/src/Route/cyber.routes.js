import express from "express";
import {
  getCyberPage,
  saveCyberPage
} from "../Controller/cyber.controller.js";

const router = express.Router();

/* GET page data */
router.get("/cyber", getCyberPage);

/* CREATE / UPDATE page data */
router.post("/cyber", saveCyberPage);

export default router;
