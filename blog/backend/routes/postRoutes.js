import express from "express";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/data-source.js";
import Post from "../entities/Post.js";

const router = express.Router();
const postRepo = AppDataSource.getRepository(Post);

// Middleware for JWT
function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.sendStatus(403);
  try {
    const decoded = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    res.sendStatus(403);
  }
}

// Create post
router.post("/", authMiddleware, async (req, res) => {
  const { title, content } = req.body;
  const post = postRepo.create({ title, content });
  const saved = await postRepo.save(post);
  res.json(saved);
});

// Get all posts
router.get("/", async (req, res) => {
  const posts = await postRepo.find({ order: { id: "DESC" } });
  res.json(posts);
});

// Update post
router.put("/:id", authMiddleware, async (req, res) => {
  const post = await postRepo.findOneBy({ id: parseInt(req.params.id) });
  if (!post) return res.sendStatus(404);
  Object.assign(post, req.body);
  const updated = await postRepo.save(post);
  res.json(updated);
});

// Delete post
router.delete("/:id", authMiddleware, async (req, res) => {
  await postRepo.delete(req.params.id);
  res.send("Deleted");
});

export default router;
