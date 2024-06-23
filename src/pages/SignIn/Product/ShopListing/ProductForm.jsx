import React from 'react';
import './Productform.css';


const ProductForm = ({ product }) => {
    return (
        <div className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <div className="product-details">
                <p className="product-name">{product.name}</p>
                <p className="product-price">{product.price}</p>
                <div className="product-actions">
                    <button className="more-colors">MORE COLOURS</button>
                    <span className="selling-fast">SELLING FAST</span>
                </div>
                <button className="love-button">❤</button>
            </div>
        </div>
    );
};

export default ProductForm;
