import React from 'react';
import { useParams } from 'react-router-dom';
import './ProductDetail.css';
import initialProducts from './Data/productData/productData.jsx'; 
const ProductDetails = () => {
    const { id } = useParams();
    const productId = parseInt(id);
    const product = initialProducts.find(p => p.id === productId);

    console.log("Product ID from params:", productId); // Логирование ID продукта из параметров
    console.log("Product found:", product); // Логирование данных продукта

    if (!product) {
        return <div>Product not found</div>;
    }

    return (
        <div className="product-details-container">
            <div className="product-main">
                <div className="product-image">
                    <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                    <h1>{product.name}</h1>
                    <p className="product-price">{product.price}</p>
                    <div className="product-rating">
                        <span>Rating: </span>
                        <span className="rating-value">4.7</span>
                        <span> (952 reviews)</span>
                    </div>
                    <div className="product-color">
                        <span>Colour: </span>
                        <span className="color-value">WHITE</span>
                    </div>
                    <div className="product-size">
                        <label htmlFor="size-select">Size: </label>
                        <select id="size-select">
                            <option value="">Please select</option>
                            <option value="6">6</option>
                            <option value="7">7</option>
                            <option value="8">8</option>
                            <option value="9">9</option>
                            <option value="10">10</option>
                        </select>
                    </div>
                    <button className="add-to-cart">Add to Cart</button>
                    <button className="wishlist-button">❤</button>
                    <div className="product-details">
                        <h2>Product Details</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
                    </div>
                    <div className="product-care">
                        <h2>Look After Me</h2>
                        <p>Machine wash according to instructions on care label.</p>
                    </div>
                    <div className="product-about">
                        <h2>About Me</h2>
                        <p>Main: 100% Real Leather.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
