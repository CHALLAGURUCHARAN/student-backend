const sqlite3 = require("sqlite3").verbose();

/*
 WHY THIS?
 This creates or opens a local file called students.db
 SQLite stores the entire database inside this single file.
*/
const db = new sqlite3.Database("./students.db", (err) => {
    if (err) {
        console.log("❌ Cannot connect to database", err);
    } else {
        console.log("✅ SQLite Database Connected");
    }
});

// Enable foreign keys (optional but recommended)
db.run("PRAGMA foreign_keys = ON;");

/*
 WHY CREATE TABLE HERE?
 When your backend starts, this block runs automatically.
 No need to manually create tables anywhere.
*/
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS students (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT UNIQUE,
            course TEXT
        )
    `);
});

module.exports = db;