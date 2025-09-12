import React from "react";
import "./styles/HeroSection.css";
import Lottie from "lottie-react";
import face from "./animation/face.json";

const Hero = () => {
  return (
    <section className="hero">
      {/* Left Section */}
      <div className="hero-left">
        <h1>
          I'm <span className="highlight">Rethabile Makgoba</span>, a software dev
          based in Johannesburg
        </h1>

        <div className="hero-buttons">
          {/* View My Profile Button */}
          <button className="profile-btn">
  <span className="btn-text">
    <span>View My Profile</span>
  </span>
  <span className="btn-extend">
    <span className="play-circle">
      <span className="play-icon"></span>
    </span>
  </span>
</button>

          {/* Hire Me Button */}
          <button className="hire-btn">Hire Me</button>
        </div>
      </div>

      {/* Right Section */}
      <div className="hero-right">
        <Lottie animationData={face} loop={true} className = "hero-lottie"/>
      </div>
    </section>
  );
};

export default Hero;
