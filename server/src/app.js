
const express = require("express");
const cors = require("cors");

const app = express();
const applicationRoutes = require("./routes/applicationRoutes");

// Allowed frontend origins
const allowedOrigins = [
    "http://localhost:5173",
    ...(process.env.CLIENT_URL || "")
        .split(",")
        .map((url) => url.trim())
        .filter(Boolean)
];

// CORS configuration
app.use(
    cors({
        origin: (origin, callback) => {
            // Allow requests without an Origin header (e.g. Postman)
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error("Not allowed by CORS"));
        }
    })
);

app.use(express.json());

// API routes
app.use("/api/applications", applicationRoutes);

// Default route
app.get("/", (req, res) => {
    res.send("Welcome to CareerTrack API!");
});

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CareerTrack API is running!"
    });
});

module.exports = app;