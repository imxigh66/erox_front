import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';
import MenShose from '../ContentHome/image/men.jpg';
import WShose from '../ContentHome/image/adidasi.jpg';

const NavbarSections = () => {
  const [visible, setVisible] = useState(false);
  const [showWomenCategories, setShowWomenCategories] = useState(false);
  const [showMenCategories, setShowMenCategories] = useState(false);
  const navigate = useNavigate();

  // Женские категории по сезонам
  const womenSpringSummerCategories = [
    "Pantofi", "Stiletto", "Adidași", "Loaferi", "Sandale", "Șlapi"
  ];
  const womenFallWinterCategories = [
    "Cizme", "Botine"
  ];

  // Мужские категории по сезонам
  const menSpringSummerCategories = [
    "Pantofi", "Stiletto", "Adidași", "Loaferi", "Sandale", "Șlapi"
  ];
  const menFallWinterCategories = [
    "Cizme", "Botine"
  ];

  const handleCategoryClick = (category) => {
    const formattedCategory = category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
    navigate(`/shopping-listing?category=${formattedCategory}`);
  };

  const toggleWomenCategories = () => {
    setShowWomenCategories(!showWomenCategories);
    setShowMenCategories(false); // Скрываем мужские категории при открытии женских
  };

  const toggleMenCategories = () => {
    setShowMenCategories(!showMenCategories);
    setShowWomenCategories(false); // Скрываем женские категории при открытии мужских
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setVisible(true);
      } else {
        setVisible(true); // Изменено на true, чтобы всегда было видно
      }
    };
  
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <Box className={`navbar-sections ${visible ? 'visible' : ''}`} style={{ zIndex: 900 }}>
      <div className="navbar-container">
        <div className="dropdown">
          <button className="dropdown-button" onClick={toggleWomenCategories}>Femei</button>
        </div>
        <div className="dropdown">
          <button className="dropdown-button" onClick={toggleMenCategories}>Barbati</button>
        </div>
        <div className="dropdown">
          <Link to="/about-us" className="dropdown-button" style={{ textDecoration: 'none' }}>
            About Us
          </Link>
          <Link to="/gift-card" className="dropdown-button" style={{ textDecoration: 'none' }}>
            Gift Card
          </Link>
        </div>
      </div>

      {/* Категории для женщин */}
      {showWomenCategories && (
        <Box className="dropdown-box">
          <Box className="categories-with-image">
            <div className="category-list">
              <span className="category-title">PRIMAVARA-VARA</span>
              <ul>
                {womenSpringSummerCategories.map((item) => (
                  <li key={item}>
                    <Link to={`/shopping-listing?category=${item.toLowerCase().replace(/ /g, '-')}`}>{item}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="category-list">
              <span className="category-title">TOAMNA-IARNA</span>
              <ul>
                {womenFallWinterCategories.map((item) => (
                  <li key={item}>
                    <Link to={`/shopping-listing?category=${item.toLowerCase().replace(/ /g, '-')}`}>{item}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <img src={WShose} alt="Women Category" className="category-image" />
          </Box>
        </Box>
      )}

      {/* Категории для мужчин */}
      {showMenCategories && (
        <Box className="dropdown-box">
          <Box className="categories-with-image">
            <div className="category-list">
              <span className="category-title">PRIMAVARA-VARA</span>
              <ul>
                {menSpringSummerCategories.map((item) => (
                  <li key={item}>
                    <Link to={`/shopping-listing?category=${item.toLowerCase().replace(/ /g, '-')}`}>{item}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="category-list">
              <span className="category-title">TOAMNA-IARNA</span>
              <ul>
                {menFallWinterCategories.map((item) => (
                  <li key={item}>
                    <Link to={`/shopping-listing?category=${item.toLowerCase().replace(/ /g, '-')}`}>{item}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <img src={MenShose} alt="Men Category" className="category-image" />
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default NavbarSections;
