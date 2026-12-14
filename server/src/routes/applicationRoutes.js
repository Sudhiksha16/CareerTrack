const express = require("express");
const router = express.Router();

const {
    getApplications,
    createApplication,
    updateApplication,
    deleteApplication,
    getDashboardStats
} = require("../controllers/applicationController");

router.get("/", getApplications);
router.post("/", createApplication);

router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);

router.get("/stats", getDashboardStats);

module.exports = router;
