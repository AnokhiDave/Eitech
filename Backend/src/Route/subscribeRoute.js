import express from "express";
import { subscribeUser } from "../Controller/subscribeController.js";

const router = express.Router();

router.post("/subscribe", subscribeUser);

export default router;
