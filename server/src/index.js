import express from "express";
import session from "express-session";
const session = require("express-session");
import cors from "cors";
import "dotenv/config";
import dotenv from "dotenv";
import { pool } from "./db.js";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import argon2 from "argon2";

dotenv.config();
const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN }));
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.get("/api/db-check", async (_request, response) => {
  try {
    const result = await pool.query("SELECT NOW() AS server_time");
    response.json({
      message: "Database connection successful!"
    });
  } catch (error) {
    console.error(error);
    response.status(500).json({ error: "Database connection failed" });
  }
});

app.post("/signup", async (req, res, next) => {
  try {
    const passwordHash = await argon2.hash(req.body.password);
    await pool.query("INSERT INTO user_registration (username, email, mobile_number, password_hash) VALUES ($1, $2, $3, $4)", [
      req.body.username,
      req.body.email,
      req.body.mobile_number,
      passwordHash,
    ]);
     res.status(201).json({ message: "User entry added" });
  } catch(error) {
    console.error("Error adding to leaderboard:", error.message);
    return res.status(500).json({ message: "Could not create user" });
  }
});

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    },
  }),
);

app.use(passport.initialize());
app.use(passport.session());

passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      const { rows } = await pool.query("SELECT * FROM user_registration WHERE username = $1", [username]);
      const user = rows[0];

      if (!user) {
        return done(null, false, { message: "Incorrect username" });
      }
      if (user.password !== password) {
        return done(null, false, { message: "Incorrect password" });
      }
      return done(null, user);
    } catch(err) {
      return done(err);
    }
  })
);


const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
