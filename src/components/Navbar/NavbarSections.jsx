import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; // Импортируем хук для переводов
import './Navbar.css';
import MenShose from '../../assets/new1.png';
import WShose from '../../assets/new2.png';

const NavbarSections = () => {
  const { t } = useTranslation(); // Используем хук для работы с переводами
  const [visible, setVisible] = useState(false);
  const [showWomenCategories, setShowWomenCategories] = useState(false);
  const [showMenCategories, setShowMenCategories] = useState(false);
  const navigate = useNavigate();

  const handleCategoryClick = (category, sex) => {
    const formattedCategory = category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
    navigate(`/shopping-listing?category=${formattedCategory}&sex=${sex}`);
  };

  const handleMouseEnterWomen = () => {
    setShowWomenCategories(true);
    setShowMenCategories(false); // Скрываем мужские категории при наведении на женские
  };

  const handleMouseEnterMen = () => {
    setShowMenCategories(true);
    setShowWomenCategories(false); // Скрываем женские категории при наведении на мужские
  };

  const handleMouseLeave = () => {
    setShowWomenCategories(false);
    setShowMenCategories(false); // Скрываем все категории при уходе мыши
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

  // Стили для категорий
  const categoryItemStyle = {
    position: 'relative',
    padding: '5px 0',
    cursor: 'pointer',
    transition: 'color 0.3s ease',
    fontSize: '30px',
  };

  const categoryItemHoverStyle = {
    color: '#555',
    borderBottom: '2px solid black',
  };

  return (
    <Box
      className={`navbar-sections ${visible ? 'visible' : ''}`}
      style={{ zIndex: 900 }}
      onMouseLeave={handleMouseLeave} // Закрываем категории при уходе курсора с секции
    >
      <div className="navbar-container">
        <div
          className="dropdown"
          onMouseEnter={handleMouseEnterWomen} // Открываем категории для женщин при наведении
        >
          <button className="dropdown-button">{t('women')}</button>
        </div>
        <div
          className="dropdown"
          onMouseEnter={handleMouseEnterMen} // Открываем категории для мужчин при наведении
        >
          <button className="dropdown-button">{t('men')}</button>
        </div>
        <div className="dropdown">
          <Link to="/about-us" className="dropdown-button" style={{ textDecoration: 'none' }}>
            {t('aboutUs')}
          </Link>
          <button
            className="dropdown-button"
            onClick={() => handleCategoryClick('GiftVaucher', 2)} // Обработчик для GiftCard
            style={{ textDecoration: 'none' }}
          >
            {t('giftCard')}
          </button>
        </div>
      </div>

      {/* Категории для женщин */}
      {showWomenCategories && (
        <Box className="dropdown-box">
          <Box className="categories-with-image">
            <img src={WShose} alt="Women Category" className="category-image" />
            <div className="category-list">
              <ul>
                <li
                  style={categoryItemStyle}
                  onClick={() => handleCategoryClick('Boots', 0)}
                  onMouseEnter={(e) => {
                    e.target.style.color = categoryItemHoverStyle.color;
                    e.target.style.borderBottom = categoryItemHoverStyle.borderBottom;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#000';
                    e.target.style.borderBottom = 'none';
                  }}
                >
                  {t('botine')}
                </li>
                <li
                  style={categoryItemStyle}
                  onClick={() => handleCategoryClick('Cizme', 0)}
                  onMouseEnter={(e) => {
                    e.target.style.color = categoryItemHoverStyle.color;
                    e.target.style.borderBottom = categoryItemHoverStyle.borderBottom;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#000';
                    e.target.style.borderBottom = 'none';
                  }}
                >
                  {t('cizme')}
                </li>
              </ul>
            </div>
          </Box>
        </Box>
      )}

      {/* Категории для мужчин */}
      {showMenCategories && (
        <Box className="dropdown-box">
          <Box className="categories-with-image">
            <div className="category-list">
              <ul>
                <li
                  style={categoryItemStyle}
                  onClick={() => handleCategoryClick('Ghete', 1)}
                  onMouseEnter={(e) => {
                    e.target.style.color = categoryItemHoverStyle.color;
                    e.target.style.borderBottom = categoryItemHoverStyle.borderBottom;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#000';
                    e.target.style.borderBottom = 'none';
                  }}
                >
                  {t('botine')}
                </li>
                <li
                  style={categoryItemStyle}
                  onClick={() => handleCategoryClick('Pantofi', 1)}
                  onMouseEnter={(e) => {
                    e.target.style.color = categoryItemHoverStyle.color;
                    e.target.style.borderBottom = categoryItemHoverStyle.borderBottom;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#000';
                    e.target.style.borderBottom = 'none';
                  }}
                >
                  {t('pantofi')}
                </li>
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
