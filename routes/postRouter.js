const express = require("express");
const mongoose = require("mongoose");
const Post = require("../models/Post");
const Comment = require("../models/Comment");

const router = express.Router();

// Check the id is valid before any route with :id
router.param("id", (req, res, next, id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: "Invalid post id" });
  next();
});

// GET /posts → all posts
router.get("/", async (req, res) => {
  res.json(await Post.find());
});

// GET /posts/:id → one post
router.get("/:id", async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

// POST /posts → create a post
router.post("/", async (req, res) => {
  try {
    res.status(201).json(await Post.create(req.body));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT /posts/:id → update a post
router.put("/:id", async (req, res) => {
  const result = await Post.updateOne({ _id: req.params.id }, req.body, { runValidators: true });
  if (result.matchedCount === 0) return res.status(404).json({ error: "Post not found" });
  res.json(await Post.findById(req.params.id));
});

// DELETE /posts/:id → delete a post and its comments
router.delete("/:id", async (req, res) => {
  const result = await Post.deleteOne({ _id: req.params.id });
  if (result.deletedCount === 0) return res.status(404).json({ error: "Post not found" });
  await Comment.deleteMany({ postId: req.params.id });
  res.status(204).end();
});

// GET /posts/:id/comments → comments of a post
router.get("/:id/comments", async (req, res) => {
  res.json(await Comment.find({ postId: req.params.id }));
});

// POST /posts/:id/comments → add a comment
router.post("/:id/comments", async (req, res) => {
  try {
    const comment = await Comment.create({ postId: req.params.id, comment: req.body.comment });
    res.status(201).json(comment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;