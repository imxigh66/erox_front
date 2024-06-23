import React from 'react';
import { Link as MuiLink } from '@mui/material';
import { Link } from 'react-router-dom';

const womenCategories = [
  "Top Rated Shoes", "Bestsellers", "View all", "New in", "Sandals", "Heels",
  "Ballet Pumps", "Flat Sandals", "Sliders & Flip flops", "Boots", "Loafers"
];

const WomenCategories = () => {
  return (
    <div className="dropdown-content">
      {womenCategories.map((item) => (
        <MuiLink
          component={Link}
          to={`/shopping-listing?category=${item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
          color="inherit"
          key={item}
        >
          {item}
        </MuiLink>
      ))}
    </div>
  );
};

export default WomenCategories;
