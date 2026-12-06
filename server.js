import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "10kb" }));

let totalUsers = 0;

app.get("/", (req, res) => {
  res.json({
    name: "MSiS-MD Backend",
    status: "running"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    ok: true
  });
});

app.get("/api/stats", (req, res) => {
  res.json({
    totalUsers,
    activeSessions: 0,
    dailyNew: 0,
    totalPaired: 0
  });
});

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
