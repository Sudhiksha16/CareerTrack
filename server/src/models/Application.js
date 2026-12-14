
const mongoose = require("mongoose");

// 1. Define the application schema
const applicationSchema = new mongoose.Schema({

    company: {
        type: String,
        required: true,
        trim: true
    },

    role: {
        type: String,
        required: true,
        trim: true
    },

    status: {
        type: String,
        enum: ["Applied", "Interview", "Assessment", "Offer", "Rejected"],
        default: "Applied"
    },

    location: {
        type: String,
        trim: true
    },

    jobType: {
        type: String,
        enum: ["Full-time", "Part-time", "Internship", "Contract"],
        default: "Full-time"
    },

    appliedDate: {
        type: Date,
        default: Date.now
    },

    jobUrl: {
        type: String,
        trim: true
    },

    notes: {
        type: String,
        trim: true
    }

}, { timestamps: true });

// 2. Create the model
const Application = mongoose.model(
    "Application",
    applicationSchema
);

// 3. Export the model
module.exports = Application;