require("dotenv").config();

const express = require("express");
const db = require("./config/db");
const studentRoutes = require("./routes/students");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Student Management API is running." });
});

app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ server: "OK", database: "Connected" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ server: "OK", database: "Disconnected" });
  }
});

app.use("/api/students", studentRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});