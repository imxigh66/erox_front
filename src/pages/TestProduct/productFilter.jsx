import React, { useState } from 'react';
import './productFilter.css'; // Ensure the file name matches exactly

const ProductFilter = ({ onFilterChange }) => {
    const [dropdown, setDropdown] = useState(null);

    const toggleDropdown = (name) => {
        setDropdown(dropdown === name ? null : name);
    };

    const handleFilterChange = (filterType, value) => {
        onFilterChange(filterType, value);
        setDropdown(null);
    };

    return (
        <div className="product-filter-container">
            <div className="product-filter">
                <div className="filter-group">
                    <button className="filter-button" onClick={() => toggleDropdown('sort')}>Sort</button>
                    {dropdown === 'sort' && (
                        <div className="dropdown-content">
                            <a href="#" onClick={() => handleFilterChange('sort', 'low-to-high')}>Price: Low to High</a>
                            <a href="#" onClick={() => handleFilterChange('sort', 'high-to-low')}>Price: High to Low</a>
                            <a href="#" onClick={() => handleFilterChange('sort', 'newest')}>Newest Arrivals</a>
                        </div>
                    )}
                </div>
                <div className="filter-group">
                    <button className="filter-button" onClick={() => toggleDropdown('size')}>Size</button>
                    {dropdown === 'size' && (
                        <div className="dropdown-content">
                            {['36', '37', '38', '39', '40', '41'].map(size => (
                                <a href="#" key={size} onClick={() => handleFilterChange('size', size)}>{size}</a>
                            ))}
                        </div>
                    )}
                </div>
                <div className="filter-group">
                    <button className="filter-button" onClick={() => toggleDropdown('leather')}>Leather</button>
                    {dropdown === 'leather' && (
                        <div className="dropdown-content">
                            {['Leather', 'Suede', 'Nabuk'].map(leather => (
                                <a href="#" key={leather} onClick={() => handleFilterChange('leather', leather)}>{leather}</a>
                            ))}
                        </div>
                    )}
                </div>
                <div className="filter-group">
                    <button className="filter-button" onClick={() => toggleDropdown('colour')}>Colour</button>
                    {dropdown === 'colour' && (
                        <div className="dropdown-content">
                            {['Red', 'Blue', 'Green'].map(colour => (
                                <a href="#" key={colour} onClick={() => handleFilterChange('colour', colour)}>{colour}</a>
                            ))}
                        </div>
                    )}
                </div>
                <div className="filter-group">
                    <button className="filter-button" onClick={() => toggleDropdown('priceRange')}>Price Range</button>
                    {dropdown === 'priceRange' && (
                        <div className="dropdown-content">
                            <a href="#" onClick={() => handleFilterChange('priceRange', '0-50')}>£0 - £50</a>
                            <a href="#" onClick={() => handleFilterChange('priceRange', '51-100')}>£51 - £100</a>
                            <a href="#" onClick={() => handleFilterChange('priceRange', '101-150')}>£101 - £150</a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductFilter;
