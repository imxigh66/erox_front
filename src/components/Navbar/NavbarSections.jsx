import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';
import MenShose from '../ContentHome/image/men.jpg'
import WShose from '../ContentHome/image/adidasi.jpg'

const NavbarSections = () => {
  const [visible, setVisible] = useState(false);
  const [showWomenCategories, setShowWomenCategories] = useState(false);
  const [showMenCategories, setShowMenCategories] = useState(false);
  const navigate = useNavigate();

  const womenCategories = [
    "Pantofi eleganti", "Pantofi casual", "Ghete", "Botine", "Cizme", 
    "Pantofi sport", "Sandale cu toc", "Sandale", "Saboti", "Balerini"
  ];

  const menCategories = [
    "Pantofi eleganti", "Pantofi casual", "Ghete", "Botine", "Cizme", 
    "Pantofi sport", "Sandale cu toc", "Sandale", "Saboti", "Balerini"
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
        </div>
      </div>

      {showWomenCategories && (
        <Box className="dropdown-box">
          <Box className="categories-with-image">
            <ul>
              {womenCategories.map((item) => (
                <li key={item}>
                  <Link to={`/shopping-listing?category=${item.toLowerCase().replace(/ /g, '-')}`}>{item}</Link>
                </li>
              ))}
            </ul>
            <img src={WShose} alt="Women Category" className="category-image" style={{ width: '200px', height: 'auto' }}  />
          </Box>
        </Box>
      )}

      {showMenCategories && (
        <Box className="dropdown-box">
          <Box className="categories-with-image">
            <ul>
              {menCategories.map((item) => (
                <li key={item}>
                  <Link to={`/shopping-listing?category=${item.toLowerCase().replace(/ /g, '-')}`}>{item}</Link>
                </li>
              ))}
            </ul>
            <img 
  src={MenShose} 
  alt="Men Category" 
  className="category-image" 
  style={{ width: '200px', height: 'auto' }}  /* Инлайн-стили для управления размером изображения */
/>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default NavbarSections;
