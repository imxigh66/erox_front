import React from 'react';
import './ProductHome.css';

const ProductHome = ({ name, price, colors, imageUrl }) => {
  return (
    <div className="product-card">
      <img src={imageUrl} alt={name} className="product-image" />
      <h2>{name}</h2>
      <p className="price">{price}</p>
      <p className="colors">Available Colors: {colors.join(", ")}</p>
      <button className="view-button">View</button>
    </div>
  );
};

export default ProductHome;
