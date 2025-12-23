import express from "express";
import {
  getCommentsByBlogId,
  createComment,
} from "../Controller/CommentController.js";

const router = express.Router();

router.get("/:blogId", getCommentsByBlogId);
router.post("/", createComment);

export default router;