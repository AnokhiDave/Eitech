import express from "express";
import {
  getWorkArea,
  upsertWorkArea
} from "../Controller/workArea.controller.js";

const router = express.Router();

router.get("/", getWorkArea);
router.post("/", upsertWorkArea);

export default router;
