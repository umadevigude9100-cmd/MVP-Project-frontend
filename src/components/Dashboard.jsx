import React, { useEffect, useState } from "react";
import axios from "axios";
import MetricCard from "./ui/MetricCard";

const Dashboard = () => {
    const [metrics, setMetrics] = useState(null);
    const [insights, setInsights] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Adjusting to common localhost port for industry standards
                const [metricsRes, insightsRes] = await Promise.all([
                    axios.get("https://mvp-project-7oze.onrender.com/api/metrics"),
                    axios.get("https://mvp-project-7oze.onrender.com/api/insights")
                ]);
                setMetrics(metricsRes.data);
                setInsights(insightsRes.data);
            } catch (error) {
                console.error("Error fetching productivity data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="container"><p>Fetching analytics...</p></div>;
    if (!metrics || !insights) return <div className="container"><p>Failed to connect to analytics engine.</p></div>;

    return (
        <div className="container">
            <div className="metrics-grid">
                <MetricCard title="Lead Time" value={metrics.leadTime} unit="hrs" />
                <MetricCard title="Cycle Time" value={metrics.cycleTime} unit="days" />
                <MetricCard title="Bug Rate" value={(metrics.bugRate * 100).toFixed(0)} unit="%" />
                <MetricCard title="Deployments" value={metrics.deploymentFrequency} />
                <MetricCard title="PR Throughput" value={metrics.prThroughput} />
            </div>

            <section className="insight-section">
                <h2>
                    <span className="action-icon">💡</span> The Delivery Story
                </h2>
                <div className="insight-story">
                    {insights.story}
                </div>

                <h3>Recommended Actions</h3>
                <div className="actions-list">
                    {insights.actions.map((action, i) => (
                        <div key={i} className="action-item">
                            <span className="action-icon">→</span>
                            {action}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
