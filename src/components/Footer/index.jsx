import React from 'react';
import './Footer.css';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';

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
          <div className="social-icons">
            <FacebookIcon style={{ marginRight: '8px' }} />
            <TwitterIcon style={{ marginRight: '8px' }} />
            <InstagramIcon />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
