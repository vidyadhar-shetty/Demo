const express = require("express");
const cors = require("cors");
const deviceRoutes = require("./routes/deviceRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/devices", deviceRoutes);

// Health check endpoint
app.get("/", (req, res) => {
  res.json({ message: "NMS API is running" });
});

module.exports = app;
