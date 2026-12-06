import express from "express";
import cors from "cors";

import {
  COMMANDS,
  COMMAND_LIST,
  getMenu,
  handleCommand,
  getCommandStatus
} from "./bot-commands.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "10kb" }));

let totalUsers = 0;

app.get("/", (req, res) => {
  res.json({
    name: "MSiS-MD Backend",
    status: "running",
    commands: COMMAND_LIST.length
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    ok: true
  });
});

// Command categories and total count
app.get("/api/commands", (req, res) => {
  res.json({
    bot: "MSiS-MD",
    total: COMMAND_LIST.length,
    categories: COMMANDS
  });
});

// Full command menu
app.get("/api/menu", (req, res) => {
  res.json({
    menu: getMenu()
  });
});

// Test public bot commands
app.post("/api/test-command", (req, res) => {
  const { message } = req.body || {};

  if (typeof message !== "string" || message.length > 1000) {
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

// Check whether a command has an actual handler
app.get("/api/command-status/:name", (req, res) => {
  const status = getCommandStatus(req.params.name);

  res.json({
    command: req.params.name,
    status
  });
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

// WhatsApp pairing is not connected yet
app.post("/api/pair", (req, res) => {
  const { number } = req.body || {};

  if (!number || !/^\d{8,15}$/.test(String(number))) {
    return res.status(400).json({
      error: "Invalid phone number"
    });
  }

  return res.status(501).json({
    error: "WhatsApp pairing is not configured yet"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`MSiS-MD Backend running on port ${PORT}`);
});
