import express from "express";
import { getPosts, addPost, deletePost } from "../controllers/post.js";

const router = express.Router();

// Routes
router.get("/", getPosts);        // Fetch all posts (or feed)
router.post("/", addPost);        // Create a new post
router.delete("/:id", deletePost); // Delete a specific post by ID

export default router;
