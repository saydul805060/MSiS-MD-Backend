import express from "express";
import cors from "cors";
import pg from "pg";

import {
  COMMANDS,
  COMMAND_LIST,
  getMenu,
  handleCommand,
  getCommandStatus
} from "./bot-commands.js";

import { getWhatsAppStatus } from "./whatsapp.js";

const { Pool } = pg;

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "10kb" }));

let totalUsers = 0;

// Database environment check
console.log(
  "DATABASE_URL exists:",
  Boolean(process.env.DATABASE_URL)
);

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 10000,
  max: 5
});

pool.on("error", (error) => {
  console.error("PostgreSQL pool error:", error.message);
});

app.get("/", (req, res) => {
  res.json({
    name: "MSiS-MD Backend",
    status: "running",
    commands: COMMAND_LIST.length
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", ok: true });
});

// PostgreSQL connection test
app.get("/api/db/status", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.json({
      connected: true,
      database: "PostgreSQL",
      status: "ok"
    });
  } catch (error) {
    console.error(
      "Database connection failed:",
      error.message
    );

    res.status(503).json({
      connected: false,
      status: "error",
      message: "Database connection failed"
    });
  }
});

app.get("/api/commands", (req, res) => {
  res.json({
    bot: "MSiS-MD",
    total: COMMAND_LIST.length,
    categories: COMMANDS
  });
});

app.get("/api/menu", (req, res) => {
  res.json({ menu: getMenu() });
});

app.post("/api/test-command", (req, res) => {
  const { message } = req.body || {};

  if (
    typeof message !== "string" ||
    message.length > 1000
  ) {
    return res.status(400).json({
      error: "Invalid command message"
    });
  }

  const result = handleCommand(message, {
    isOwner: false,
    isAdmin: false,
    isGroup: false
  });

  if (result === null) {
    return res.status(400).json({
      error: "No valid command found"
    });
  }

  res.json({
    success: true,
    response: result
  });
});

app.get("/api/command-status/:name", (req, res) => {
  res.json({
    command: req.params.name,
    status: getCommandStatus(req.params.name)
  });
});

app.get("/api/whatsapp/status", (req, res) => {
  res.json(getWhatsAppStatus());
});

app.get("/api/stats", (req, res) => {
  res.json({
    totalUsers,
    activeSessions: 0,
    dailyNew: 0,
    totalPaired: 0,
    totalCommands: COMMAND_LIST.length
  });
});

app.post("/api/pair", (req, res) => {
  return res.status(501).json({
    error: "WhatsApp pairing is not configured yet"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(
    `MSiS-MD Backend running on port ${PORT}`
  );
});
