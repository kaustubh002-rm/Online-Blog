import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Schema
const blogSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: String,
}, { timestamps: true });

const Blog = mongoose.model("Blog", blogSchema);

// CREATE
app.post("/api/blogs", async (req, res) => {
  const data = await Blog.create(req.body);
  res.json(data);
});

// READ
app.get("/api/blogs", async (req, res) => {
  const data = await Blog.find().sort({ createdAt: -1 });
  res.json(data);
});

// UPDATE
app.put("/api/blogs/:id", async (req, res) => {
  const data = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(data);
});

// DELETE
app.delete("/api/blogs/:id", async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});