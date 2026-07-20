const db = require("../config/database");

// Enable foreign keys
db.run("PRAGMA foreign_keys = ON");

// Users Table
db.run(`
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    gender TEXT,
    age INTEGER,
    height REAL,
    weight REAL,
    goal TEXT,
    profile_image TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

// Activities Table
db.run(`
CREATE TABLE IF NOT EXISTS activities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    activity_date DATE NOT NULL,
    steps INTEGER DEFAULT 0,
    workout TEXT,
    duration INTEGER,
    calories_burned INTEGER,
    water_intake REAL,
    sleep_hours REAL,
    heart_rate INTEGER,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
)
`);

// Nutrition Table
db.run(`
CREATE TABLE IF NOT EXISTS nutrition (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    nutrition_date DATE NOT NULL,
    breakfast TEXT,
    lunch TEXT,
    dinner TEXT,
    snacks TEXT,
    calories INTEGER,
    protein REAL,
    carbs REAL,
    fat REAL,
    water REAL,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
)
`);

// Recommendations Table
db.run(`
CREATE TABLE IF NOT EXISTS recommendations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    bmi REAL,
    goal TEXT,
    recommended_workout TEXT,
    recommended_food TEXT,
    daily_tip TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
)
`);

console.log("Database tables created successfully.");