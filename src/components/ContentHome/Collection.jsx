import React from 'react';
import './Collection.css'; // Импортируем стили
import autumnImage from './image/осень.jpg'; // Обновите путь к изображению
import menImage from './image/winter.jpg'; // Обновите путь к изображению
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom'; // Импортируем navigate

const Collection = () => {
  const { t } = useTranslation();
  const navigate = useNavigate(); // Используем hook navigate

  const handleCategoryClick = (category, sex) => {
    const formattedCategory = category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
    
    // sex — это число: 0 для женщин, 1 для мужчин
    navigate(`/shopping-listing?category=${formattedCategory}&sex=${sex}`);
};


  const discover = "discover";
  const discoverText = "discover_text";
  const Wfashion = "w_fashion";
  const Mfashion = "m_fashion";
  const dCollection = "d_collection";

  return (
    <div className="collection-container">
      <div className="collection-section">
        <h1>{t(discover)}</h1>
        <p>{t(discoverText)}</p>
        <div className="collection-image-section">
          <div className="collection-item">
            <img
              src={autumnImage}
              alt="Women's Boots - Autumn-Winter 2024-2025"
              className="collection-image"
            />
            <div className="collection-overlay">
              <div className="collection-overlay-text">{t(Wfashion)}</div>
              <a
                href="#"
                className="discover-link"
                onClick={() => handleCategoryClick('Boots', 0)} // Женские
              >
                {t(dCollection)}
              </a>
            </div>
          </div>

          <div className="collection-item">
            <img
              src={menImage}
              alt="Men's Ghete - Winter 2024-2025"
              className="collection-image"
            />
            <div className="collection-overlay">
              <div className="collection-overlay-text">{t(Mfashion)}</div>
              <a
                href="#"
                className="discover-link"
                onClick={() => handleCategoryClick('Ghete', 1)} // Мужские
              >
                {t(dCollection)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collection;
