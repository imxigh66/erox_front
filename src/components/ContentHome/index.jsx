import React from 'react';
import './Content.css'; // Импорт стилей

import { Link } from 'react-router-dom';
import fashionImage from './image/ManCategory2.jpg'; // Обновите путь к изображению
import beautyImage from './image/womanCategory.jpg'; // Обновите путь к изображению
import newImage from './image/pantofi.jpg';
import Banner from './Banner'; // Импортируем баннер
import Collection from './Collection';
import { useTranslation } from 'react-i18next';


const Content = () => {
 
  const { t } = useTranslation();
  const titleContent = "title_key"; // Здесь должен быть ключ перевода
  const textConext = "text_key";  
const shopnow="shop_now";
const Men = "men";
const Women="women";
const traditionTitle="tradision_title";
const traditionText="tradision_text";
const traditionFooter="tradition_footer";

  return (
    <div className="content-wrapper">
      <div className="content-container">
        <div className="content full-width">
          <h1>{t(titleContent)}</h1>
          <p>
           {t(textConext)} 
          </p>
          <Link to="/shopping-listing">
            <button className="shop-now-button">{t(shopnow)}</button>
          </Link>
          
          {/* Вставляем баннер после кнопки "Shop Now" */}
          <Banner />

          <div className="image-container">
            <a href="/fashion-accessories" className="image-link">
              <img src={fashionImage} alt="Fashion & Accessories" className="clickable-image" />
              <div className="overlay">
                <div className="overlay-text">{t(Men)}</div>
              </div>
            </a>
            <a href="/fragrance-beauty" className="image-link">
              <img src={beautyImage} alt="Fragrance & Beauty" className="clickable-image" />
              <div className="overlay">
                <div className="overlay-text">{t(Women)}</div>
              </div>
            </a>
          </div>
        </div>
        <div className="content full-width special-section">
          <img src={newImage} alt="Special Collection" className="special-image" />
          <div className="special-text-container">
            <h1>EROX</h1>
            <h2>{t(traditionTitle)}</h2>
            <p>
               {t(traditionText)}
            </p>
            <p>{t(traditionFooter)}</p>
          </div>
        </div>
       
        <Collection />
      </div>
    </div>
  );
};

export default Content;
