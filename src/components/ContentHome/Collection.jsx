import React from 'react';
import './Collection.css'; // Импортируем стили
import autumnImage from './image/осень.jpg'; // Обновите путь к изображению
import menImage from './image/winter.jpg'; // Обновите путь к изображению

const Collection = () => {
    return (
      <div className="collection-container">
        <div className="collection-section">
          <h1>Discover the Autumn-Winter 2024-2025 Collection</h1>
          <p>
            Dive into our latest collection that blends style with comfort for the autumn-winter season. Featuring cutting-edge designs with a touch of tradition, this collection is made for those who seek elegance and practicality in their wardrobe.
          </p>
  
          <div className="collection-image-section">
            <div className="collection-item">
              <img src={autumnImage} alt="Women's Fashion - Autumn-Winter 2024-2025" className="collection-image" />
              <div className="collection-overlay">
                <div className="collection-overlay-text">Women's Fashion</div>
                <a href="/womens-fashion" className="discover-link">Discover the Collection</a>
              </div>
            </div>
  
            <div className="collection-item">
              <img src={menImage} alt="Men's Fashion - Winter 2024-2025" className="collection-image" />
              <div className="collection-overlay">
                <div className="collection-overlay-text">Men's Fashion</div>
                <a href="/mens-fashion" className="discover-link">Discover the Collection</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default Collection;