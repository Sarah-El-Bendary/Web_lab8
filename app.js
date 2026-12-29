const express = require("express");
const cors = require("cors");
const postRouter = require("./routes/postRouter");

const app = express();

app.use(express.json());
app.use(cors());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use("/posts", postRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

module.exports = app;
