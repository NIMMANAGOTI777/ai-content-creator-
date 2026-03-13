require("dotenv").config();
const express = require("express");
const cors = require("cors");
const generateRoute = require("./routes/generate");
const reelScriptsRoute = require("./routes/reelScripts");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "AI Content Planner API is running" });
});

// Content generation route
app.use("/api", generateRoute);

// Reel script director route
app.use("/api", reelScriptsRoute);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
