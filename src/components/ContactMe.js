import React, { useState } from "react";
import "./styles/ContactMe.css";

const ContactMe = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="contact-card">
      {/* Header */}
      <div className="contact-header">
        <h2>Contact Me</h2>
        <button 
          className="expand-btn" 
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Hide ▲" : "Expand ▼"}
        </button>
      </div>

      {/* Expandable Content */}
      <div className={`contact-content ${expanded ? "expanded" : ""}`}>
        <div className="contact-info">
          <p><strong>Email:</strong> rethabile@example.com</p>
          <p><strong>Mobile:</strong> +27 123 456 7890</p>
        </div>

        <button className="cv-btn">My CV</button>
      </div>
    </section>
  );
};

export default ContactMe;
