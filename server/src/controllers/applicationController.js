
const Application = require("../models/Application");

// Get all applications

const getApplications = async (req, res) => {
    try {
        const { status, search } = req.query;

        const filter = {};

        // Filter by application status
        if (status) {
            filter.status = status;
        }

        // Search by company or role
        if (search) {
            const escapedSearch = search.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            filter.$or = [
                { company: { $regex: escapedSearch, $options: "i" } },
                { role: { $regex: escapedSearch, $options: "i" } }
            ];
        }

        const applications = await Application.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Create a new application
const createApplication = async (req, res) => {
    try {
        const { company, role, status, location, jobType, appliedDate, jobUrl, notes } = req.body;

        if (!company || !role) {
            return res.status(400).json({
                success: false,
                message: "Company and role are required"
            });
        }

        const application = await Application.create({
            company,
            role,
            status,
            location,
            jobType,
            appliedDate,
            jobUrl,
            notes
        });

        res.status(201).json({
            success: true,
            message: "Application created successfully",
            data: application
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const updateApplication = async (req, res) => {
    try {
        const { id } = req.params;

        const application = await Application.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Application updated successfully",
            data: application
        });

    }   catch (error) {
            if (error.name === "CastError") {
                return res.status(400).json({
                    success: false,
                    message: "Invalid application ID"
                });
            }

            if (error.name === "ValidationError") {
                return res.status(400).json({
                    success: false,
                    message: error.message
                });
            }

            res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    };


const deleteApplication = async (req, res) => {
    try {
        const { id } = req.params;

        const application = await Application.findByIdAndDelete(id);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Application deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            });
        }

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const getDashboardStats = async (req, res) => {
    try {
        const [
            totalApplications,
            applied,
            assessments,
            interviews,
            offers,
            rejected
        ] = await Promise.all([
            Application.countDocuments(),
            Application.countDocuments({ status: "Applied" }),
            Application.countDocuments({ status: "Assessment" }),
            Application.countDocuments({ status: "Interview" }),
            Application.countDocuments({ status: "Offer" }),
            Application.countDocuments({ status: "Rejected" })
        ]);

        res.status(200).json({
            success: true,
            data: {
                totalApplications,
                applied,
                assessments,
                interviews,
                offers,
                rejected
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getApplications,
    createApplication,
    updateApplication,
    deleteApplication,
    getDashboardStats
};