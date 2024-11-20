import React, { useEffect, useState } from 'react';
import './Content.css'; // Импорт стилей
import { Link } from 'react-router-dom';

import newImage from './image/pantofi.jpg';
import Banner from './Banner'; // Импортируем баннер
import Collection from './Collection';
import ProductCard from '../../pages/TestProduct/ProductCard'; // Импортируем карточку продукта
import { getProductbyFilter } from '../../../Api/productApi'; // Функция для фильтрации по дате
import { useTranslation } from 'react-i18next';

const Content = () => {
  const { t } = useTranslation();
  const [newProducts, setNewProducts] = useState([]);
  const titleContent = "title_key"; 
  const textConext = "text_key";  
  const shopnow = "shop_now";
  const Men = "men";
  const Women = "women";
  const traditionTitle = "tradision_title";
  const traditionText = "tradision_text";
  const traditionFooter = "tradition_footer";
  const newArrivals = "new_Arrivals";

  // Получение новых продуктов
  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const queryParams = '?sortBy=createdDate&sortOrder=desc&limit=5'; // Фильтр по дате создания (сортировка по убыванию)
        const response = await getProductbyFilter(queryParams);
        setNewProducts(response.data.slice(0, 5)); // Ограничиваем количество продуктов до 5
      } catch (error) {
        console.error('Ошибка при загрузке новых продуктов:', error);
      }
    };

    fetchNewArrivals();
  }, []);

  return (
    <div className="content-wrapper">
      <div className="content-container">
        <div className="content full-width">
          <h1>{t(titleContent)}</h1>
          <p>{t(textConext)}</p>
          <Link to="/shopping-listing">
            <button className="shop-now-button">{t(shopnow)}</button>
          </Link>
          
          <Banner />
        </div>

        <div className="content full-width special-section">
          <img src={newImage} alt="Special Collection" className="special-image" />
          <div className="special-text-container">
            <h1>EROX</h1>
            <h2>{t(traditionTitle)}</h2>
            <p>{t(traditionText)}</p>
            <p>{t(traditionFooter)}</p>
          </div>
        </div>
        
        <div className="collection-container" >
  <Collection />
</div>


        {/* Секция "New Arrivals" */}
        <div className="content new-arrivals-section">
          <h2>{t(newArrivals)}</h2>
          <div className="new-arrivals-products">
            {newProducts.map((product) => (
              <ProductCard key={product.productId} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Content;