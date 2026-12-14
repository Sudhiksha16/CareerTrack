
import { useEffect, useState } from "react";
import API from "../services/api";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

function Dashboard() {

    // Store dashboard statistics
    const [stats, setStats] = useState({
        totalApplications: 0,
        applied: 0,
        assessments: 0,
        interviews: 0,
        offers: 0,
        rejected: 0
    });

    // Store recent applications
    const [recentApplications, setRecentApplications] = useState([]);

    // Loading and error states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch dashboard data
    useEffect(() => {

        const fetchDashboardData = async () => {

            try {
                setLoading(true);
                setError("");

                // Fetch statistics
                const statsResponse = await API.get("/applications/stats");

                setStats(statsResponse.data.data);

                // Fetch recent applications
                const applicationsResponse = await API.get("/applications");

                setRecentApplications(
                    applicationsResponse.data.data.slice(0, 5)
                );

            } catch (error) {

                console.error("Error fetching dashboard data:", error);

                setError("Unable to load dashboard data. Please try again.");

            } finally {

                setLoading(false);

            }
        };

        fetchDashboardData();

    }, []);

    // Dashboard statistic cards
    const cards = [
        { title: "Total Applications", value: stats.totalApplications },
        { title: "Applied", value: stats.applied },
        { title: "Assessments", value: stats.assessments },
        { title: "Interviews", value: stats.interviews },
        { title: "Offers", value: stats.offers },
        { title: "Rejected", value: stats.rejected }
    ];

    // Prepare chart data
    const chartData = [
        { name: "Applied", value: stats.applied },
        { name: "Assessment", value: stats.assessments },
        { name: "Interview", value: stats.interviews },
        { name: "Offers", value: stats.offers },
        { name: "Rejected", value: stats.rejected }
    ].filter((item) => item.value > 0);

    // Chart colors
    const COLORS = [
        "#2563eb",
        "#f59e0b",
        "#8b5cf6",
        "#16a34a",
        "#dc2626"
    ];

    return (

        <div className="dashboard">

            <h1>Dashboard</h1>

            <p>Track and manage your job application journey.</p>

            {loading ? (

                <p>Loading dashboard...</p>

            ) : error ? (

                <p className="error-message">{error}</p>

            ) : (

                <>

                    {/* STATISTICS GRID */}

                    <div className="stats-grid">

                        {cards.map((card) => (

                            <div className="stat-card" key={card.title}>

                                <h3>{card.title}</h3>

                                <h2>{card.value}</h2>

                            </div>

                        ))}

                    </div>


                    {/* APPLICATION STATUS CHART */}

                    <div className="chart-section">

                        <h2>Application Status Overview</h2>

                        {chartData.length === 0 ? (

                            <p>No application data available.</p>

                        ) : (

                            <ResponsiveContainer width="100%" height={300}>

                                <PieChart>

                                    <Pie
                                        data={chartData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={100}
                                        label
                                    >

                                        {chartData.map((entry, index) => (

                                            <Cell
                                                key={entry.name}
                                                fill={COLORS[index % COLORS.length]}
                                            />

                                        ))}

                                    </Pie>

                                    <Tooltip />

                                    <Legend />

                                </PieChart>

                            </ResponsiveContainer>

                        )}

                    </div>


                    {/* RECENT APPLICATIONS */}

                    <div className="recent-section">

                        <h2>Recent Applications</h2>

                        {recentApplications.length === 0 ? (

                            <p>No applications found.</p>

                        ) : (

                            <table>

                                <thead>

                                    <tr>
                                        <th>Company</th>
                                        <th>Role</th>
                                        <th>Status</th>
                                        <th>Location</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {recentApplications.map((application) => (

                                        <tr key={application._id}>

                                            <td>{application.company}</td>

                                            <td>{application.role}</td>

                                            <td>{application.status}</td>

                                            <td>
                                                {application.location || "Not specified"}
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        )}

                    </div>

                </>

            )}

        </div>

    );

}

export default Dashboard;