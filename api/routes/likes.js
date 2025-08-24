import express from "express";
import { getLikes, addLike, deleteLike } from "../controllers/like.js";

const router = express.Router();

// Routes
router.get("/", getLikes);       // Get likes
router.post("/", addLike);       // Add a like
router.delete("/", deleteLike);  // Remove a like

export default router;
