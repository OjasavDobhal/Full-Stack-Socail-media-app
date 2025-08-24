import { poolPromise, sql } from "../connect.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// REGISTER
export const register = async (req, res) => {
  try {
    const pool = await poolPromise;

    // CHECK IF USER EXISTS
    const checkUser = await pool
      .request()
      .input("username", sql.VarChar, req.body.username)
      .query("SELECT * FROM users WHERE username = @username");

    if (checkUser.recordset.length > 0) {
      return res.status(409).json("User already exists!");
    }

    // HASH PASSWORD
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(req.body.password, salt);

    // INSERT USER (escape password column)
    await pool
      .request()
      .input("username", sql.VarChar, req.body.username)
      .input("email", sql.VarChar, req.body.email)
      .input("password", sql.VarChar, hashedPassword)
      .input("name", sql.VarChar, req.body.name)
      .query(
        "INSERT INTO users (username, email, [password], name) VALUES (@username, @email, @password, @name)"
      );

    return res.status(201).json("User has been created.");
  } catch (err) {
    console.error("Register Error:", err);
    return res.status(500).json("Something went wrong during registration.");
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const pool = await poolPromise;

    const result = await pool
      .request()
      .input("username", sql.VarChar, req.body.username)
      .query("SELECT * FROM users WHERE username = @username");

    if (result.recordset.length === 0) {
      return res.status(404).json("User not found!");
    }

    const user = result.recordset[0];

    // Compare password
    const checkPassword = bcrypt.compareSync(req.body.password, user.password);
    if (!checkPassword) {
      return res.status(400).json("Wrong password or username!");
    }

    // JWT
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || "secretkey", {
      expiresIn: "7d",
    });

    const { password, ...others } = user;

    res
      .cookie("accessToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // only secure in prod
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      })
      .status(200)
      .json(others);
  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json("Something went wrong during login.");
  }
};

// LOGOUT
export const logout = (req, res) => {
  res
    .clearCookie("accessToken", {
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    })
    .status(200)
    .json("User has been logged out.");
};
