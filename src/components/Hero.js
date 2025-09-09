import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Welcome To Sunrise College of Engineering</h1>
        <p>Empowering students with knowledge, skills, and innovation.</p>
        <button className="cta-btn">Apply Now</button>
      </div>
      <div className="hero-video">
        <video autoPlay loop muted>
        </video>
      </div>
    </section>
  );
};

export default Hero;
