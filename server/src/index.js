import express from "express";
import session from "express-session";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./db.js";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import argon2 from "argon2";

dotenv.config();
const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN,
    credentials: true,
  }),
);
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.get("/api/db-check", async (_request, response) => {
  try {
    const result = await pool.query("SELECT NOW() AS server_time");
    response.json({
      message: "Database connection successful!",
    });
  } catch (error) {
    console.error(error);
    response.status(500).json({ error: "Database connection failed" });
  }
});

app.post("/signup", async (req, res, next) => {
  try {
    const passwordHash = await argon2.hash(req.body.password);
    await pool.query(
      "INSERT INTO user_registration (username, email, mobile_number, password_hash) VALUES ($1, $2, $3, $4)",
      [req.body.username, req.body.email, req.body.mobile_number, passwordHash],
    );
    res.status(201).json({ message: "User entry added" });
  } catch (error) {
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
      const { rows } = await pool.query(
        "SELECT * FROM user_registration WHERE username = $1",
        [username],
      );
      const user = rows[0];

      if (!user) {
        return done(null, false, { message: "Incorrect username" });
      }

      const passwordMatches = await argon2.verify(user.password_hash, password);

      if (!passwordMatches) {
        return done(null, false, { message: "Incorrect password" });
      }
      return done(null, user);
    } catch (error) {
      return done(error);
    }
  }),
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, username, email, mobile_number, about, avatar_url FROM user_registration WHERE id = $1",
      [id],
    );
    const user = rows[0];

    done(null, user ?? false);
  } catch (error) {
    done(error);
  }
});

function requireAuth(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }

  return res.status(401).json({ message: "Please log in" });
}



app.get("/api/users", requireAuth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, username
       FROM user_registration
       WHERE id <> $1
       ORDER BY username`,
      [req.user.id],
    );

    res.json({ users: rows });
  } catch (error) {
    console.error("Could not load users:", error);
    res.status(500).json({ message: "Could not load users" });
  }
});

app.get("/api/me", requireAuth, (req, res) => {
  res.json({ user: req.user });
});

app.post("/api/messages", requireAuth, async (req, res) => {
  const { recipientId, content } = req.body;

  if (!Number.isInteger(recipientId) || typeof content !== "string" || !content.trim()) {
    return res.status(400).json({ message: "A recipient and message are required" });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO messages (sender_id, recipient_id, content)
       VALUES ($1, $2, $3)
       RETURNING id, sender_id, recipient_id, content, created_at`,
      [req.user.id, recipientId, content.trim()],
    );

    return res.status(201).json({ message: rows[0] });
  } catch (error) {
    console.error("Could not send message:", error);
    return res.status(500).json({ message: "Could not send message" });
  }
});

app.get("/api/messages/:otherUserId", requireAuth, async (req, res) => {
  const otherUserId = Number(req.params.otherUserId);

  if (!Number.isInteger(otherUserId)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  try {
    const { rows } = await pool.query(
      `SELECT id, sender_id, recipient_id, content, created_at
       FROM messages
       WHERE (sender_id = $1 AND recipient_id = $2)
          OR (sender_id = $2 AND recipient_id = $1)
       ORDER BY created_at ASC, id ASC`,
      [req.user.id, otherUserId],
    );

    return res.json({
      currentUserId: req.user.id,
      messages: rows,
    });
  } catch (error) {
    console.error("Could not load messages:", error);
    return res.status(500).json({ message: "Could not load messages" });
  }
});

app.put("/api/profile", requireAuth, async (req, res) => {
  const { username, mobile_number, about } = req.body;

  try {
    const { rows } = await pool.query(
      `UPDATE user_registration
       SET username = $1, mobile_number = $2, about = $3
       WHERE id = $4
       RETURNING id, username, email, mobile_number, about, avatar_url`,
      [username, mobile_number, about, req.user.id],
    );

    if (!rows[0]) {
      return res.status(404).json({ message: "Profile not found" });
    }

    return res.json({ user: rows[0] });
  } catch (error) {
    console.error("Could not update profile:", error);
    return res.status(500).json({ message: "Could not update profile" });
  }
});




app.post("/login", (req, res) => {
  passport.authenticate("local", (error, user, info) => {
    if (error) {
      return res.status(500).json({ message: "Login failed" });
    }

    if (!user) {
      return res.status(401).json({
        message: info?.message || "Invalid username or password",
      });
    }

    req.logIn(user, (loginError) => {
      if (loginError) {
        return res.status(500).json({ message: "Could not create session" });
      }

      return res.json({
        message: "Login successful",
        user: {
          id: user.id,
          username: user.username,
        },
      });
    });
  })(req, res);
});

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
