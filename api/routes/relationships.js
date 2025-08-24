import express from "express";
import { 
  getRelationships, 
  addRelationship, 
  deleteRelationship 
} from "../controllers/relationship.js";

const router = express.Router();

// Routes
router.get("/", getRelationships);       // Get followers/following
router.post("/", addRelationship);       // Follow a user
router.delete("/", deleteRelationship);  // Unfollow a user

export default router;
