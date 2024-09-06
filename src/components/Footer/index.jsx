import React from 'react';
import './Footer.css';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        
        {/* Company Section */}
        <div className="footer-section">
          <h6>Companie</h6>
          <ul>
            <li><Link to="/about-us">Despre Noi</Link></li>
            <li><Link to="/shop">Magazine</Link></li>
          </ul>
        </div>

        {/* Assistance Section */}
        <div className="footer-section">
          <h6>Asistență</h6>
          <ul>
            <li><Link to="/delivery">Livrare</Link></li>
            <li><Link to="/garanty">Retur</Link></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-section" id="contact">
          <h6>Contact</h6>
          <p>📞 (+373) 79 46 46 45</p>
          <p>✉️ contact@erox.md</p>
          <p>Luni-Vineri: 09:00 - 18:00</p>
          <p>Sâmbăta: 09:00 - 12:00</p>
        </div>

        {/* Social Media Icons */}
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
