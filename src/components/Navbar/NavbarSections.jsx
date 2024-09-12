import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; // Импортируем хук для переводов
import './Navbar.css';
import MenShose from '../ContentHome/image/men.jpg';
import WShose from '../ContentHome/image/adidasi.jpg';

const NavbarSections = () => {
  const { t } = useTranslation(); // Используем хук для работы с переводами
  const [visible, setVisible] = useState(false);
  const [showWomenCategories, setShowWomenCategories] = useState(false);
  const [showMenCategories, setShowMenCategories] = useState(false);
  const navigate = useNavigate();

  // Категории
  const womenSpringSummerCategories = [
    t("pantofi"), t("stiletto"), t("adidasi"), t("loaferi"), t("sandale"), t("slapi")
  ];
  const womenFallWinterCategories = [
    t("cizme"), t("botine")
  ];

  const menSpringSummerCategories = [
    t("pantofi"), t("stiletto"), t("adidasi"), t("loaferi"), t("sandale"), t("slapi")
  ];
  const menFallWinterCategories = [
    t("cizme"), t("botine")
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
          <button className="dropdown-button" onClick={toggleWomenCategories}>{t("women")}</button>
        </div>
        <div className="dropdown">
          <button className="dropdown-button" onClick={toggleMenCategories}>{t("men")}</button>
        </div>
        <div className="dropdown">
          <Link to="/about-us" className="dropdown-button" style={{ textDecoration: 'none' }}>
            {t("aboutUs")}
          </Link>
          <Link to="/gift-card" className="dropdown-button" style={{ textDecoration: 'none' }}>
            {t("giftCard")}
          </Link>
        </div>
      </div>

      {/* Категории для женщин */}
      {showWomenCategories && (
        <Box className="dropdown-box">
          <Box className="categories-with-image">
            <div className="category-list">
              <span className="category-title">{t("springSummer")}</span>
              <ul>
                {womenSpringSummerCategories.map((item) => (
                  <li key={item}>
                    <Link to={`/shopping-listing?category=${item.toLowerCase().replace(/ /g, '-')}`}>{item}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="category-list">
              <span className="category-title">{t("fallWinter")}</span>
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
              <span className="category-title">{t("springSummer")}</span>
              <ul>
                {menSpringSummerCategories.map((item) => (
                  <li key={item}>
                    <Link to={`/shopping-listing?category=${item.toLowerCase().replace(/ /g, '-')}`}>{item}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="category-list">
              <span className="category-title">{t("fallWinter")}</span>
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
