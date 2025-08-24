import { poolPromise, sql } from "../connect.js";
import jwt from "jsonwebtoken";
import moment from "moment";

// ✅ Get comments for a post
export const getComments = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .input("postId", sql.Int, req.query.postId)
      .query(`
        SELECT c.*, u.id AS userId, u.name, u.profilePic
        FROM comments AS c
        JOIN users AS u ON u.id = c.userId
        WHERE c.postId = @postId
        ORDER BY c.createdAt DESC
      `);

    return res.status(200).json(result.recordset);
  } catch (err) {
    return res.status(500).json(err);
  }
};

// ✅ Add new comment
export const addComment = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const pool = await poolPromise;
      await pool
        .request()
        .input("desc", sql.NVarChar, req.body.desc)
        .input("createdAt", sql.DateTime, moment(Date.now()).format("YYYY-MM-DD HH:mm:ss"))
        .input("userId", sql.Int, userInfo.id)
        .input("postId", sql.Int, req.body.postId)
        .query(`
          INSERT INTO comments([desc], createdAt, userId, postId) 
          VALUES (@desc, @createdAt, @userId, @postId)
        `);

      return res.status(200).json("Comment has been created.");
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};

// ✅ Delete comment
export const deleteComment = async (req, res) => {
  const token = req.cookies.accessToken; // 🔄 made consistent
  if (!token) return res.status(401).json("Not authenticated!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const pool = await poolPromise;
      const result = await pool
        .request()
        .input("id", sql.Int, req.params.id)
        .input("userId", sql.Int, userInfo.id)
        .query(`
          DELETE FROM comments WHERE id = @id AND userId = @userId
        `);

      if (result.rowsAffected[0] > 0) {
        return res.json("Comment has been deleted!");
      } else {
        return res.status(403).json("You can delete only your comment!");
      }
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};
