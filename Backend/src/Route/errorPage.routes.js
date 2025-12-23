import express from "express";
import {
  getErrorPage,
  upsertErrorPage
} from "../Controller/errorPage.controller.js";

const router = express.Router();

router.get("/error-page", getErrorPage);
router.post("/error-page", upsertErrorPage);

export default router;
