import express from "express";
import cors from "cors";
import "dotenv/config";
import { pool } from "./db.js";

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

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
