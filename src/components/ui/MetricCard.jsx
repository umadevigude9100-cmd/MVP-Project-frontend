import React from "react";

const MetricCard = ({ title, value, unit }) => {
    return (
        <div className="card">
            <div className="metric-title">{title}</div>
            <div className="metric-value">
                {value}
                {unit && <span className="metric-unit">{unit}</span>}
            </div>
        </div>
    );
};

export default MetricCard;
