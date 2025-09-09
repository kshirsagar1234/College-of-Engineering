import React from "react";
import "./Footer.css";
import { FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-info">
          <h3>Sunrise College of Engineering</h3>
          <p>123 Engineering Road, Bangalore, India</p>
          <p>Email: <a href="mailto:info@xyzcollege.edu">info@sunrisecollege.edu</a></p>
          <p>Phone: <a href="tel:+919876543210">+91 98765 43210</a></p>
        </div>

        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Sunrise College of Engineering. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
