import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h6>About Us</h6>
          <p>We are dedicated to providing the best quality footwear.</p>
        </div>
        <div className="footer-section">
          <h6>Contact</h6>
          <p>Email: info@erox.com</p>
        </div>
        <div className="footer-section">
          <h6>Follow Us</h6>
          <p>Facebook | Twitter | Instagram</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
