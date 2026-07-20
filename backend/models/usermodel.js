const db = require("../config/database");

// Find user by email
function findUserByEmail(email, callback) {
    db.get(
        "SELECT * FROM users WHERE email = ?",
        [email],
        callback
    );
}

// Create new user
function createUser(user, callback) {
    const sql = `
        INSERT INTO users
        (full_name, email, password, gender, age, height, weight, goal)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(
        sql,
        [
            user.full_name,
            user.email,
            user.password,
            user.gender,
            user.age,
            user.height,
            user.weight,
            user.goal
        ],
        callback
    );
}

module.exports = {
    findUserByEmail,
    createUser
};