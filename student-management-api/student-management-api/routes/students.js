const express = require("express");
const db = require("../config/db");

const router = express.Router();

// CREATE: Register a student
router.post("/", async (req, res) => {
  try {
    const { name, email, course, age } = req.body;

    if (!name || !email || !course) {
      return res.status(400).json({
        message: "Name, email and course are required."
      });
    }

    const [result] = await db.execute(
      "INSERT INTO students (name, email, course, age) VALUES (?, ?, ?, ?)",
      [name, email, course, age ?? null]
    );

    res.status(201).json({
      message: "Student registered successfully.",
      studentId: result.insertId
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "This email is already registered." });
    }
    console.error(error);
    res.status(500).json({ message: "Server error." });
  }
});

// READ: Get all students
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT * FROM students ORDER BY id DESC"
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error." });
  }
});

// READ: Get one student by ID
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT * FROM students WHERE id = ?",
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Student not found." });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error." });
  }
});

// UPDATE: Edit a student
router.put("/:id", async (req, res) => {
  try {
    const { name, email, course, age } = req.body;

    if (!name || !email || !course) {
      return res.status(400).json({
        message: "Name, email and course are required."
      });
    }

    const [result] = await db.execute(
      "UPDATE students SET name = ?, email = ?, course = ?, age = ? WHERE id = ?",
      [name, email, course, age ?? null, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found." });
    }

    res.json({ message: "Student updated successfully." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "This email is already used by another student." });
    }
    console.error(error);
    res.status(500).json({ message: "Server error." });
  }
});

// DELETE: Remove a student
router.delete("/:id", async (req, res) => {
  try {
    const [result] = await db.execute(
      "DELETE FROM students WHERE id = ?",
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found." });
    }

    res.json({ message: "Student deleted successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error." });
  }
});

module.exports = router;