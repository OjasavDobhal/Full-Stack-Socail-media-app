import express from "express";
import { 
  getStories, 
  addStory, 
  deleteStory 
} from "../controllers/story.js";

const router = express.Router();

// Routes
router.get("/", getStories);        // Get all stories
router.post("/", addStory);         // Add a new story
router.delete("/:id", deleteStory); // Delete a story by ID

export default router;
