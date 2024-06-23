import React from 'react';

const ProductFilter = ({ onFilterChange }) => {
    return (
        <div className="product-filter">
            <select onChange={(e) => onFilterChange('size', e.target.value)}>
                <option value="">Size</option>
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
            </select>
            <select onChange={(e) => onFilterChange('color', e.target.value)}>
                <option value="">Color</option>
                <option value="black">Black</option>
                <option value="white">White</option>
                <option value="red">Red</option>
            </select>
        </div>
    );
};

export default ProductFilter;
