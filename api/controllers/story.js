import { poolPromise, sql } from "../connect.js";
import jwt from "jsonwebtoken";
import moment from "moment";

export const getStories = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const pool = await poolPromise;
      const result = await pool
        .request()
        .input("followerUserId", sql.Int, userInfo.id)
        .query(`
          SELECT TOP 4 s.*, u.name 
          FROM stories AS s
          JOIN users AS u ON u.id = s.userId
          LEFT JOIN relationships AS r 
            ON s.userId = r.followedUserId AND r.followerUserId = @followerUserId
          ORDER BY s.createdAt DESC
        `);

      return res.status(200).json(result.recordset);
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};

export const addStory = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const pool = await poolPromise;
      await pool
        .request()
        .input("img", sql.VarChar, req.body.img)
        .input("createdAt", sql.DateTime, moment(Date.now()).toDate())
        .input("userId", sql.Int, userInfo.id)
        .query(`
          INSERT INTO stories (img, createdAt, userId)
          VALUES (@img, @createdAt, @userId)
        `);

      return res.status(200).json("Story has been created.");
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};

export const deleteStory = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const pool = await poolPromise;
      const result = await pool
        .request()
        .input("id", sql.Int, req.params.id)
        .input("userId", sql.Int, userInfo.id)
        .query(`
          DELETE FROM stories 
          WHERE id = @id AND userId = @userId
        `);

      if (result.rowsAffected[0] > 0) {
        return res.status(200).json("Story has been deleted.");
      } else {
        return res.status(403).json("You can delete only your story!");
      }
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};
