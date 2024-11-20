import React from 'react';
import './Footer.css';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  const Companie_="Companie";
  const DespreNoi_="DespreNoi";
const Magazine_="Magazine";
const Livrare_="Livrare";
const Retur_="Retur";
const Luni_Simbata="Luni-Simbata";
const Duminica_="Duminica";
const FollowUs_="FollowUs";
const Asistență_="Asistență";
const Contact_="Contact";

  return (
    <footer className="footer">
      <div className="footer-content">
        
        {/* Company Section */}
        <div className="footer-section">
          <h6>{t(Companie_)}</h6>
          <ul>
            <li><Link to="/about-us">{t(DespreNoi_)}</Link></li>
            <li><Link to="/shop">{t(Magazine_)}</Link></li>
          </ul>
        </div>

        {/* Assistance Section */}
        <div className="footer-section">
          <h6>{t(Asistență_)}</h6>
          <ul>
            <li><Link to="/delivery">{t(Livrare_)}</Link></li>
            <li><Link to="/garanty">{t(Retur_)}</Link></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-section" id="contact">
          <h6>{t(Contact_)}</h6>
          <p>📞 (+373) 69060503</p>
          <p>✉️ contact@eroxshoes.com</p>
          <p>{t(Luni_Simbata)}: 10:00 - 19:00</p>
          <p>{t(Duminica_)}: 10:00 - 16:00</p>
        </div>

        {/* Social Media Icons */}
        <div className="footer-section">
        <h6>{t(FollowUs_)}</h6>
  <div className="social-icons">
    <a href="https://www.facebook.com/p/Erox-100063522935248/" target="_blank" rel="noopener noreferrer">
      <FacebookIcon style={{ marginRight: '8px', color: '#4267B2' }} />
    </a>
    <a href="https://www.instagram.com/erox.md/" target="_blank" rel="noopener noreferrer">
      <InstagramIcon style={{ color: '#E1306C' }} />
    </a>
  </div>
</div>

      </div>
    </footer>
  );
};

export default Footer;
