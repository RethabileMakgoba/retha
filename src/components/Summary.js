import React, { useState } from "react";
import "./styles/Summary.css";

const Summary = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="summary">
      {/* Header with toggle */}
      <div className="summary-header">
        <h2>Professional Summary</h2>
        <button 
          className="expand-btn" 
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Hide ▲" : "Expand ▼"}
        </button>
      </div>

      {/* Content */}
      <div className={`summary-content ${expanded ? "expanded" : ""}`}>
        {/* Education Card */}
        <div className="summary-card">
          <h3>Education</h3>
          <ul>
            <li>Diploma in Information Technology in Software Development (2024)</li>
            <li>Java Oracle 1Z0-808 (2025)</li>
            <li>Pearson IT Specialist Certification - Certiport (2025)</li>
          </ul>
        </div>

        {/* Experience Card */}
        <div className="summary-card">
          <h3>Experience</h3>
          <ul>
            <li>Software Development in Java at Afrika Tikkun (2025)</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Summary;
