import { poolPromise, sql } from "../connect.js";
import jwt from "jsonwebtoken";

// ✅ Get followers of a user
export const getRelationships = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .input("followedUserId", sql.Int, req.query.followedUserId)
      .query("SELECT followerUserId FROM relationships WHERE followedUserId = @followedUserId");

    return res.status(200).json(result.recordset.map(r => r.followerUserId));
  } catch (err) {
    return res.status(500).json(err);
  }
};

// ✅ Follow a user
export const addRelationship = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const pool = await poolPromise;
      await pool
        .request()
        .input("followerUserId", sql.Int, userInfo.id)
        .input("followedUserId", sql.Int, req.body.userId)
        .query("INSERT INTO relationships (followerUserId, followedUserId) VALUES (@followerUserId, @followedUserId)");

      return res.status(200).json("Following");
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};

// ✅ Unfollow a user
export const deleteRelationship = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const pool = await poolPromise;
      await pool
        .request()
        .input("followerUserId", sql.Int, userInfo.id)
        .input("followedUserId", sql.Int, req.query.userId)
        .query("DELETE FROM relationships WHERE followerUserId = @followerUserId AND followedUserId = @followedUserId");

      return res.status(200).json("Unfollow");
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};
