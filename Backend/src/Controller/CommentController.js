import Comment from "../Model/CommentModel.js";

/* GET COMMENTS FOR ONE BLOG ONLY */
export const getCommentsByBlogId = async (req, res) => {
  try {
    const comments = await Comment.find({
      blogId: req.params.blogId,
    }).sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ADD COMMENT */
export const createComment = async (req, res) => {
  try {
    const comment = new Comment({
      blogId: req.body.blogId,
      name: req.body.name,
      email: req.body.email,
      message: req.body.message,
    });

    await comment.save();
    res.status(201).json(comment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};