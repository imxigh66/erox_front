import React from 'react';
import { Link as MuiLink } from '@mui/material';
import { Link } from 'react-router-dom';

const menCategories = [
  "Formal Shoes", "Casual Shoes", "Sports Shoes", "Sandals", "Boots", "Slippers"
];

const MenCategories = () => {
  return (
    <div className="dropdown-content">
      {menCategories.map((item) => (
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

export default MenCategories;
