// controllers/user.js
import { poolPromise, sql } from "../connect.js";
import jwt from "jsonwebtoken";

export const getUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const pool = await poolPromise;

    const result = await pool
      .request()
      .input("userId", sql.Int, userId)
      .query("SELECT id, username, email, name, city, website, profilePic, coverPic FROM users WHERE id = @userId");

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json(result.recordset[0]);
  } catch (err) {
    return res.status(500).json(err);
  }
};

export const updateUser = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not authenticated!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const pool = await poolPromise;

      const result = await pool
        .request()
        .input("name", sql.NVarChar, req.body.name)
        .input("city", sql.NVarChar, req.body.city)
        .input("website", sql.NVarChar, req.body.website)
        .input("profilePic", sql.NVarChar, req.body.profilePic)
        .input("coverPic", sql.NVarChar, req.body.coverPic)
        .input("id", sql.Int, userInfo.id)
        .query(
          "UPDATE users SET name=@name, city=@city, website=@website, profilePic=@profilePic, coverPic=@coverPic WHERE id=@id"
        );

      if (result.rowsAffected[0] > 0) {
        return res.json("Updated!");
      } else {
        return res.status(403).json("You can update only your own profile!");
      }
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};
