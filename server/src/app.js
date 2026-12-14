const express = require("express");
const cors = require("cors");

const app = express();
const applicationRoutes = require("./routes/applicationRoutes");
// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/applications", applicationRoutes);

// Default route
app.get("/", (req, res) => {
    res.send("Welcome to CareerTrack API!");
});


app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CareerTrack API is running!"
    });
});


module.exports = app;