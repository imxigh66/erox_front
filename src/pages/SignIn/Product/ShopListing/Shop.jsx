import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from './ProductForm.jsx';
import './Shop.css'
const initialProducts = [
    { id: 1, name: "New Balance 530 trainers in white and grey", price: "£87.00", image: "/path/to/new-balance-530.jpg", category: "trainers" },
    { id: 2, name: "Some Heels", price: "£100.00", image: "/path/to/heels.jpg", category: "heels" },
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

export default ShoppingListing;
