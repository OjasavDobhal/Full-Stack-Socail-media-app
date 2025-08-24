import { poolPromise, sql } from "../connect.js";
import jwt from "jsonwebtoken";

// Get all likes for a post
export const getLikes = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .input("postId", sql.Int, req.query.postId)
      .query("SELECT userId FROM likes WHERE postId = @postId");

    return res.status(200).json(result.recordset.map((like) => like.userId));
  } catch (err) {
    return res.status(500).json(err.message);
  }
};

// Add a like to a post
export const addLike = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const pool = await poolPromise;
      await pool
        .request()
        .input("userId", sql.Int, userInfo.id)
        .input("postId", sql.Int, req.body.postId)
        .query("INSERT INTO likes (userId, postId) VALUES (@userId, @postId)");

      return res.status(200).json("Post has been liked.");
    } catch (err) {
      return res.status(500).json(err.message);
    }
  });
};

// Delete a like
export const deleteLike = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const pool = await poolPromise;
      await pool
        .request()
        .input("userId", sql.Int, userInfo.id)
        .input("postId", sql.Int, req.query.postId)
        .query("DELETE FROM likes WHERE userId = @userId AND postId = @postId");

      return res.status(200).json("Post has been disliked.");
    } catch (err) {
      return res.status(500).json(err.message);
    }
  });
};
