const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const posts = [];
const comments = [];

let nextPostId = 1;
let nextCommentId = 1;

function findPost(id) {
  return posts.find((p) => p.id === Number(id));
}

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.get("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(post);
});

app.post("/posts", (req, res) => {
  const name = req.body.name ?? req.body.title;
  const content = req.body.content;

  if (!name || !content) {
    return res.status(400).json({ error: "name and content are required" });
  }

  const post = { id: nextPostId++, name, content };
  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post);
  res.status(201).json(post);
});

app.put("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const name = req.body.name ?? req.body.title;
  const content = req.body.content;

  if (name === undefined && content === undefined) {
    return res.status(400).json({ error: "Send name and/or content to update" });
  }

  if (name !== undefined) post.name = name;
  if (content !== undefined) post.content = content;

  console.log(`Updated post ${JSON.stringify(post)}`);
  res.json(post);
});

app.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }

  const [deleted] = posts.splice(index, 1);

  for (let i = comments.length - 1; i >= 0; i--) {
    if (comments[i].postId === deleted.id) comments.splice(i, 1);
  }

  console.log(`Deleted post ${deleted.id}`);
  res.status(204).end();
});

app.get("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(comments.filter((c) => c.postId === post.id));
});

app.post("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  if (!req.body.comment) {
    return res.status(400).json({ error: "comment is required" });
  }

  const comment = { id: nextCommentId++, postId: post.id, comment: req.body.comment };
  console.log(`Adding comment ${JSON.stringify(comment)}`);
  comments.push(comment);
  res.status(201).json(comment);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
