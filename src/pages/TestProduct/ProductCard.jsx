import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    if (!product) {
        console.error('ProductCard received undefined product:', product);
        return null; // Return null or a placeholder component
    }

    return (
        <div className="product-card">
            <img src={product.image || 'path/to/default-image.jpg'} alt={product.name || 'Product Image'} className="product-image" />
            <div className="product-details">
                <p className="product-name">{product.name}</p>
                <p className="product-price">{product.price}</p>
                <div className="product-actions">
                    <Link to={`/product/${product.id}`} className="detail-link">
                        <button className="more-colors">Detail</button>
                    </Link>
                </div>
                <button className="love-button">❤</button>
            </div>
        </div>
    );
};

export default ProductCard;
