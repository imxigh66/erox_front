import React from 'react';
import './Content.css'; // Импортируйте стили
import ProductHome from '../TrendingProductHome';

const Content = () => {
  const products = [
    {
      name: "Classic Leather Shoes",
      price: "$120",
      colors: ["Black", "Brown", "Tan"],
      imageUrl: "https://via.placeholder.com/150" // Замените URL на нужный вам
    },
    {
      name: "Elegant Suede Boots",
      price: "$150",
      colors: ["Navy", "Gray"],
      imageUrl: "https://via.placeholder.com/150" // Замените URL на нужный вам
    },
  ];

  return (
    <div className="content-container">
      <div className="content full-width">
        <h1>Premium Leather Shoes</h1>
        <p>
          Discover the finest quality leather shoes crafted with precision and care. Our collection offers timeless designs and unmatched comfort. Join thousands of satisfied customers who have elevated their style with our premium footwear.
        </p>
        <button className="shop-now-button">Shop Now</button>
      </div>
      <div className="content full-width">
        <h1>New Arrivals</h1>
        <div className="products">
          {products.map((product, index) => (
            <ProductHome
              key={index}
              name={product.name}
              price={product.price}
              colors={product.colors}
              imageUrl={product.imageUrl}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Content;
