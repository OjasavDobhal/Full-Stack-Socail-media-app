import { poolPromise, sql } from "../connect.js";
import jwt from "jsonwebtoken";
import moment from "moment";

// ✅ Get Posts
export const getPosts = async (req, res) => {
  const userId = req.query.userId;
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const pool = await poolPromise;

      let q, request;
      if (userId && userId !== "undefined") {
        q = `SELECT p.*, u.id AS userId, u.name, u.profilePic 
             FROM posts AS p 
             JOIN users AS u ON (u.id = p.userId) 
             WHERE p.userId = @userId 
             ORDER BY p.createdAt DESC`;
        request = pool.request().input("userId", sql.Int, userId);
      } else {
        q = `SELECT p.*, u.id AS userId, u.name, u.profilePic 
             FROM posts AS p 
             JOIN users AS u ON (u.id = p.userId)
             LEFT JOIN relationships AS r ON (p.userId = r.followedUserId) 
             WHERE r.followerUserId = @id OR p.userId = @id
             ORDER BY p.createdAt DESC`;
        request = pool.request().input("id", sql.Int, userInfo.id);
      }

      const result = await request.query(q);
      return res.status(200).json(result.recordset);
    } catch (error) {
      return res.status(500).json(error);
    }
  });
};

// ✅ Add Post
export const addPost = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const pool = await poolPromise;
      const q =
        "INSERT INTO posts([desc], img, createdAt, userId) VALUES (@desc, @img, @createdAt, @userId)";

      await pool
        .request()
        .input("desc", sql.NVarChar, req.body.desc)
        .input("img", sql.NVarChar, req.body.img)
        .input("createdAt", sql.DateTime, moment(Date.now()).toDate())
        .input("userId", sql.Int, userInfo.id)
        .query(q);

      return res.status(200).json("Post has been created.");
    } catch (error) {
      return res.status(500).json(error);
    }
  });
};

// ✅ Delete Post
export const deletePost = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const pool = await poolPromise;
      const q = "DELETE FROM posts WHERE id = @id AND userId = @userId";

      const result = await pool
        .request()
        .input("id", sql.Int, req.params.id)
        .input("userId", sql.Int, userInfo.id)
        .query(q);

      if (result.rowsAffected[0] > 0)
        return res.status(200).json("Post has been deleted.");

      return res.status(403).json("You can delete only your post");
    } catch (error) {
      return res.status(500).json(error);
    }
  });
};
