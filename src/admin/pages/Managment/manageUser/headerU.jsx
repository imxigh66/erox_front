import React from 'react';
import { Breadcrumbs, Link, Typography } from '@mui/material';

function Header() {
  return (
    <div style={{ marginBottom: '20px' }}>
      <Typography variant="h4" gutterBottom>
        User List
      </Typography>
      <Breadcrumbs aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="/">
          Home
        </Link>
        <Link underline="hover" color="inherit" href="/list">
          List
        </Link>
       
      </Breadcrumbs>
    </div>
  );
}

export default Header;
