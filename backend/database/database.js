const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Database file
const dbPath = path.join(__dirname, "fitness.db");

// Create or connect to database
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("Database connection failed:", err.message);
    } else {
        console.log("Connected to SQLite Database");

        // Create Users Table
        db.run(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                fullname TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                phone TEXT,
                age INTEGER,
                gender TEXT,
                password TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Create Activities Table
        db.run(`
            CREATE TABLE IF NOT EXISTS activities (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                date TEXT NOT NULL,
                activity TEXT NOT NULL,
                duration INTEGER NOT NULL,
                calories INTEGER NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        console.log("Tables created successfully.");
    }
});

module.exports = db;

db.run(`

CREATE TABLE IF NOT EXISTS nutrition(

id INTEGER PRIMARY KEY AUTOINCREMENT,

mealType TEXT,

foodName TEXT,

calories INTEGER,

protein INTEGER,

created_at DATETIME DEFAULT CURRENT_TIMESTAMP

)

`);