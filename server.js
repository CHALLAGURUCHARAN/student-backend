const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const app = express();


app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.send("Student Backend Running...");
});


app.post("/students", (req, res) => {
    const { name, email, course } = req.body;

    if (!name || !email || !course) {
        return res.status(400).json({ message: "All fields required" });
    }

    
    const sql = `INSERT INTO students (name, email, course) VALUES (?, ?, ?)`;

    db.run(sql, [name, email, course], function (err) {
        if (err) {
            return res.status(500).json({ message: "Email already exists" });
        }

        res.json({
            id: this.lastID,
            message: "Student added successfully"
        });
    });
});


app.get("/students", (req, res) => {
    const sql = `SELECT * FROM students`;

    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ message: "Error fetching students" });
        }

        res.json(rows);
    });
});


app.put("/students/:id", (req, res) => {
    const { id } = req.params;
    const { name, email, course } = req.body;

    const sql = `
        UPDATE students 
        SET name = ?, email = ?, course = ?
        WHERE id = ?
    `;

    db.run(sql, [name, email, course, id], function (err) {
        if (err) {
            return res.status(500).json({ message: "Update failed" });
        }

        res.json({ message: "Student updated successfully" });
    });
});


app.delete("/students/:id", (req, res) => {
    const { id } = req.params;

    const sql = `DELETE FROM students WHERE id = ?`;

    db.run(sql, [id], function (err) {
        if (err) {
            return res.status(500).json({ message: "Delete failed" });
        }

        res.json({ message: "Student deleted successfully" });
    });
});


app.listen(5000, () => {
    console.log("🚀 Server running on http://localhost:5000");
});