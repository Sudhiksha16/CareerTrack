
import { useEffect, useState } from "react";
import API from "../services/api";

function Applications() {
    const [applications, setApplications] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        company: "",
        role: "",
        status: "Applied",
        location: "",
        jobType: "Full-time",
        jobUrl: "",
        notes: ""
    });

    // Fetch applications for Add, Edit and Delete operations
    const fetchApplications = async () => {
        try {
            const response = await API.get("/applications", {
                params: { search, status }
            });

            if (!Array.isArray(response.data.data)) {
                throw new Error("Invalid applications response");
            }

            setApplications(response.data.data);
            setError("");
        } catch (error) {
            console.error("Fetching error:", error);
            setError("Unable to load applications. Please try again.");
        }
    };

    // Fetch applications whenever search or status changes
    useEffect(() => {
        let ignore = false;

        const loadApplications = async () => {
            try {
                const response = await API.get("/applications", {
                    params: { search, status }
                });

                if (!Array.isArray(response.data.data)) {
                    throw new Error("Invalid applications response");
                }

                if (!ignore) {
                    setApplications(response.data.data);
                    setError("");
                }
            } catch (error) {
                if (!ignore) {
                    console.error("Fetching error:", error);
                    setError("Unable to load applications. Please try again.");
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadApplications();

        return () => {
            ignore = true;
        };
    }, [search, status]);

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    // Reset form
    const resetForm = () => {
        setFormData({
            company: "",
            role: "",
            status: "Applied",
            location: "",
            jobType: "Full-time",
            jobUrl: "",
            notes: ""
        });

        setEditingId(null);
        setShowForm(false);
    };

    // Add or update application
    const handleSubmit = async (e) => {
        e.preventDefault();

        const cleanedData = {
            ...formData,
            company: formData.company.trim(),
            role: formData.role.trim()
        };

        if (!cleanedData.company || !cleanedData.role) {
            alert("Company name and job role are required.");
            return;
        }

        try {
            if (editingId) {
                await API.put(`/applications/${editingId}`, cleanedData);
                alert("Application updated successfully!");
            } else {
                await API.post("/applications", cleanedData);
                alert("Application added successfully!");
            }

            resetForm();
            await fetchApplications();
        } catch (error) {
            console.error("Save error:", error);
            alert(error.response?.data?.message || "Unable to save application");
        }
    };

    // Load application details into form
    const handleEdit = (application) => {
        setFormData({
            company: application.company || "",
            role: application.role || "",
            status: application.status || "Applied",
            location: application.location || "",
            jobType: application.jobType || "Full-time",
            jobUrl: application.jobUrl || "",
            notes: application.notes || ""
        });

        setEditingId(application._id);
        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Delete application
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmed) return;

        try {
            await API.delete(`/applications/${id}`);

            alert("Application deleted successfully!");

            if (editingId === id) {
                resetForm();
            }

            await fetchApplications();
        } catch (error) {
            console.error("Delete error:", error);
            alert(error.response?.data?.message || "Unable to delete application");
        }
    };

    return (
        <div className="applications-page">

            <h1>My Applications</h1>
            <p>Manage and track all your job applications.</p>

            {/* Add Application Button */}
            <button
                className="add-button"
                onClick={() => {
                    if (showForm) {
                        resetForm();
                    } else {
                        setEditingId(null);
                        setShowForm(true);
                    }
                }}
            >
                {showForm ? "Close Form" : "+ Add Application"}
            </button>

            {/* Add / Edit Form */}
            {showForm && (
                <form
                    className="application-form"
                    onSubmit={handleSubmit}
                >

                    <input
                        name="company"
                        placeholder="Company Name"
                        value={formData.company}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="role"
                        placeholder="Job Role"
                        value={formData.role}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Applied">Applied</option>
                        <option value="Assessment">Assessment</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                    </select>

                    <input
                        name="location"
                        placeholder="Location"
                        value={formData.location}
                        onChange={handleChange}
                    />

                    <select
                        name="jobType"
                        value={formData.jobType}
                        onChange={handleChange}
                    >
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Internship">Internship</option>
                        <option value="Contract">Contract</option>
                    </select>

                    <input
                        name="jobUrl"
                        type="url"
                        placeholder="Job URL (optional)"
                        value={formData.jobUrl}
                        onChange={handleChange}
                    />

                    <textarea
                        name="notes"
                        placeholder="Notes"
                        value={formData.notes}
                        onChange={handleChange}
                    />

                    <button type="submit">
                        {editingId ? "Update Application" : "Save Application"}
                    </button>

                </form>
            )}

            {/* Search and Filter */}
            <div className="application-filters">

                <input
                    type="text"
                    placeholder="Search company or role..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="">All Statuses</option>
                    <option value="Applied">Applied</option>
                    <option value="Assessment">Assessment</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                </select>

            </div>

            {/* Applications Table */}
            <div className="applications-table">

                {loading ? (
                    <p>Loading applications...</p>
                ) : error ? (
                    <p className="error-message">{error}</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Company</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Job Type</th>
                                <th>Location</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {applications.length === 0 ? (
                                <tr>
                                    <td colSpan="6">No applications found.</td>
                                </tr>
                            ) : (
                                applications.map((application) => (
                                    <tr key={application._id}>
                                        <td>{application.company}</td>
                                        <td>{application.role}</td>
                                        <td>{application.status}</td>
                                        <td>{application.jobType}</td>
                                        <td>{application.location || "Not specified"}</td>

                                        <td>
                                            <div className="action-buttons">

                                                <button
                                                    type="button"
                                                    className="edit-button"
                                                    onClick={() => handleEdit(application)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    className="delete-button"
                                                    onClick={() => handleDelete(application._id)}
                                                >
                                                    Delete
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                )}

            </div>

        </div>
    );
}

export default Applications;