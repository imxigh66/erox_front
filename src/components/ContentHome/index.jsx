import React from 'react';
import './Content.css'; // Импорт стилей
import ProductCard from '../../pages/TestProduct/ProductCard.jsx';
import { Link } from 'react-router-dom';
import fashionImage from './image/model.jpg'; // Обновите путь к изображению
import beautyImage from './image/men.jpg'; // Обновите путь к изображению
import shoseim from './image/san1.png';
import dama1 from './image/dama1.jpg';
import dama2 from './image/dama2.jpg';
import dama3 from './image/dama3.jpg';
import dama4 from './image/dama4.jpg';
import newImage from './image/banner000.png';

const Content = () => {
  const products = [
    {
      id: 1,
      name: "Sandals",
      price: "$120",
      size: "M",
      material: "Leather",
      color: "Black",
      category: "Shoes",
      image: shoseim // Замените URL на ваше изображение
    },
    {
      id: 2,
      name: "Sandals",
      price: "$150",
      size: "L",
      material: "Suede",
      color: "Gray",
      category: "Boots",
      image: dama1 // Замените URL на ваше изображение
    },
    {
      id: 3,
      name: "Sandals",
      price: "$150",
      size: "L",
      material: "Suede",
      color: "Gray",
      category: "Boots",
      image: dama2 // Замените URL на ваше изображение
    },
    {
      id: 4,
      name: "Sandals",
      price: "$150",
      size: "L",
      material: "Suede",
      color: "Gray",
      category: "Boots",
      image: dama3 // Замените URL на ваше изображение
    },
    {
      id: 5,
      name: "Sandals",
      price: "$150",
      size: "L",
      material: "Suede",
      color: "Gray",
      category: "Boots",
      image: dama4 // Замените URL на ваше изображение
    },
    {
      id: 6,
      name: "Sandals",
      price: "$150",
      size: "L",
      material: "Suede",
      color: "Gray",
      category: "Boots",
      image: shoseim // Замените URL на ваше изображение
    },
    {
      id: 7,
      name: "Sandals",
      price: "$150",
      size: "L",
      material: "Suede",
      color: "Gray",
      category: "Boots",
      image: shoseim // Замените URL на ваше изображение
    },
    {
      id:8,
      name: "Sandals",
      price: "$150",
      size: "L",
      material: "Suede",
      color: "Gray",
      category: "Boots",
      image: shoseim // Замените URL на ваше изображение
    },
    {
      id: 9,
      name: "Sandals",
      price: "$150",
      size: "L",
      material: "Suede",
      color: "Gray",
      category: "Boots",
      image: shoseim // Замените URL на ваше изображение
    },
    {
      id: 10,
      name: "Sandals",
      price: "$150",
      size: "L",
      material: "Suede",
      color: "Gray",
      category: "Boots",
      image: shoseim // Замените URL на ваше изображение
    },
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
          <div className="image-container">
            <a href="/fashion-accessories" className="image-link">
              <img src={fashionImage} alt="Fashion & Accessories" className="clickable-image" />
              <div className="overlay">
                <div className="overlay-text">Summer</div>
              </div>
            </a>
            <a href="/fragrance-beauty" className="image-link">
              <img src={beautyImage} alt="Fragrance & Beauty" className="clickable-image" />
              <div className="overlay">
                <div className="overlay-text">New</div>
              </div>
            </a>
          </div>
        </div>
        <div className="content full-width">
          <h1>Special Collection</h1>
          <div className="single-image-container">
            <img src={newImage} alt="Special Collection" className="single-image" />
          </div>
        <div className="content full-width">
          <h1>New Arrivals</h1>
          <div className="products">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
          <Link to="/product-listing">
            <button className="load-more-button">Load more</button>
          </Link>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Content;
