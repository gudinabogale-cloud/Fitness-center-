const express = require("express");
const cors = require("cors");

require("./database/database");

const activityRoutes = require("./routes/activityRoutes");

const app = express();
const nutritionRoutes = require("./routes/nutritionRoutes");
const authRoutes = require("./routes/authRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/activity", activityRoutes);
app.use("/api/nutrition", nutritionRoutes);
app.use("/api/recommendation", recommendationRoutes);
app.use("/api/auth", authRoutes);

// Test Route

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Fitness Center API Running"
    });
});

module.exports = app;