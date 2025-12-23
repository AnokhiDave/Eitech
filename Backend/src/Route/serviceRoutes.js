import express from "express";
import {
  createService,
  bulkCreateServices,
  getAllServices,
  getServiceBySlug,
  updateService,
  deleteService
} from "../Controller/serviceController.js";

const router = express.Router();

router.post("/", createService);
router.post("/bulk", bulkCreateServices);

router.get("/", getAllServices);
router.get("/:slug", getServiceBySlug);

router.put("/:id", updateService);
router.delete("/:id", deleteService);

export default router;
