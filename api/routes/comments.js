import express from "express";
import {
  getComments,
  addComment,
  deleteComment,
} from "../controllers/comment.js";

const router = express.Router();

// Routes
router.get("/", getComments);       // Get all comments
router.post("/", addComment);       // Add a new comment
router.delete("/:id", deleteComment); // Delete comment by ID

export default router;
