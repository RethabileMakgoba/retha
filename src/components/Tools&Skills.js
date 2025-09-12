import React, { useState } from "react";
import "./styles/Tools&Skills.css";

const ToolsSkills = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="tools-skills">
      {/* Header */}
      <div className="tools-header">
        <h2>Tools & Skills</h2>
        <button 
          className="expand-btn" 
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Hide ▲" : "Extend ▼"}
        </button>
      </div>

      {/* Expandable Content */}
      <div className={`tools-content ${expanded ? "expanded" : ""}`}>
        {/* Tools Section */}
        <div className="tools-section">
          <h3>Tools</h3>
          <div className="tag-container">
            <span className="tag">Visual Studio Code</span>
            <span className="tag">IntelliJ</span>
            <span className="tag">NetBeans</span>
            <span className="tag">Git</span>
          </div>
        </div>

        {/* Skills Section */}
        <div className="skills-section">
          <h3>Skills</h3>
          <div className="tag-container">
            <span className="tag">Java</span>
            <span className="tag">C#</span>
            <span className="tag">PHP</span>
            <span className="tag">React.js</span>
            <span className="tag">CSS</span>
            <span className="tag">HTML</span>
            <span className="tag">JavaScript</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToolsSkills;
