import React from 'react';
import './Content.css'; // Импорт стилей
import ProductCard from '../../pages/TestProduct/ProductCard.jsx';
import { Link } from 'react-router-dom';
import fashionImage from './image/ManCategory2.jpg'; // Обновите путь к изображению
import beautyImage from './image/womanCategory.jpg'; // Обновите путь к изображению
import newImage from './image/pantofi.jpg';
import Banner from './Banner'; // Импортируем баннер
import Collection from './Collection';

const Content = () => {
  const products = [
    // Ваш массив продуктов
  ];

  return (
    <div className="content-wrapper">
      <div className="content-container">
        <div className="content full-width">
          <h1>Premium Leather Shoes</h1>
          <p>
            Discover the finest quality leather shoes crafted with precision and care. Our collection offers timeless designs and unmatched comfort. Join thousands of satisfied customers who have elevated their style with our premium footwear.
          </p>
          <Link to="/shopping-listing">
            <button className="shop-now-button">Shop Now</button>
          </Link>
          
          {/* Вставляем баннер после кнопки "Shop Now" */}
          <Banner />

          <div className="image-container">
            <a href="/fashion-accessories" className="image-link">
              <img src={fashionImage} alt="Fashion & Accessories" className="clickable-image" />
              <div className="overlay">
                <div className="overlay-text">Man</div>
              </div>
            </a>
            <a href="/fragrance-beauty" className="image-link">
              <img src={beautyImage} alt="Fragrance & Beauty" className="clickable-image" />
              <div className="overlay">
                <div className="overlay-text">Woman</div>
              </div>
            </a>
          </div>
        </div>
        <div className="content full-width special-section">
          <img src={newImage} alt="Special Collection" className="special-image" />
          <div className="special-text-container">
            <h1>EROX</h1>
            <h2>Традиция. Качество. Элегантность.</h2>
            <p>
              Мужская коллекция  продолжает свою традицию ,когда фабрика Erox производила исключительно мужскую обувь. Сохраняя те же ценности, коллекция адресована мужчинам с сильной индивидуальностью, которые ценят обувь исключительного качества и носят ее с непринужденной элегантностью.
            </p>
            <p>Коллекция производится на фабрике Erox, Молдова.</p>
          </div>
        </div>
       
        <Collection />
      </div>
    </div>
  );
};

export default Content;
