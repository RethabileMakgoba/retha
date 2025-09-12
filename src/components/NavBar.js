import React from "react";
import "./styles/NavBar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img className="logoPhoto" src="/logo.png" alt="Logo" />
      </div>

      <div className="navbar-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
      </div>

      <button className="contact-btn">Contact Me</button>
    </nav>
  );
};

export default Navbar;
