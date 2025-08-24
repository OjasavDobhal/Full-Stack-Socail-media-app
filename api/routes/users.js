import express from "express";
import { 
  getUser, 
  updateUser 
} from "../controllers/user.js";

const router = express.Router();

// Routes
router.get("/find/:userId", getUser); // Get a user by ID
router.put("/", updateUser);          // Update user details

export default router;
