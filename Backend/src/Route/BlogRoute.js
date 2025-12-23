import express from "express";
import {
  getAllBlogs,
  getBlogById,
  createBlog,
} from "../Controller/BlogController.js";

const router = express.Router();

router.get("/", getAllBlogs);       // GET all blogs
router.get("/:id", getBlogById);    // GET single blog
router.post("/", createBlog);       // CREATE blog

export default router;