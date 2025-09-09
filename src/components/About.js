import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-text">
          <h2>About Sunrise College of Engineering</h2>
          <p>
            Sunrise College of Engineering is committed to empowering students
            with knowledge, skills, and innovation. Our mission is to foster
            holistic development, preparing students to excel in academics,
            research, and professional life.
          </p>
          <p>
            With modern facilities, expert faculty, and a vibrant campus
            environment, we ensure every student gets the opportunity to grow
            intellectually, socially, and creatively. Join us to embark on a
            journey of learning, exploration, and excellence.
          </p>
        </div>
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1669508595978-9db290965da3?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Campus view"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
