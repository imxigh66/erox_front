import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './ShopListing.css';
import flower from '../../assets/flower.jpg';

const initialProducts = [
    { id: 1, name: "New Balance 530 trainers in white and grey", price: "£87.00", image: "/path/to/new-balance-530.jpg", category: "sports-shoes" },
    { id: 2, name: "Some Heels", price: "£100.00", image: flower, category: "heels" },
    { id: 3, name: "Some Heels", price: "£100.00", image: './assets/flover.jpg', category: "heels" },
    { id: 4, name: "Some Heels", price: "£100.00", image: './assets/flover.jpg', category: "heels" },
    { id: 5, name: "Some Heels", price: "£100.00", image: './assets/flover.jpg', category: "heels" },
    { id: 6, name: "Some Heels", price: "£100.00", image: './assets/flover.jpg', category: "heels" },
    // Add more products
];

const ShoppingListing = () => {
    const [products, setProducts] = useState([]);
    const location = useLocation();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const category = params.get('category');

        const filteredProducts = initialProducts.filter(product => product.category === category || !category);
        setProducts(filteredProducts);
    }, [location]);

    return (
        <div className="shopping-listing">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
};

const ProductCard = ({ product }) => {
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

export default ShoppingListing;
