import React from 'react';
import { Toolbar, Typography, IconButton } from '@mui/material';
import { Add, Print, FileCopy } from '@mui/icons-material';

const OrderTableToolbar = () => {
  return (
    <Toolbar>
      <Typography variant="h6" component="div" style={{ flex: '1 1 100%' }}>
        Order List
      </Typography>
      <IconButton color="primary">
        <FileCopy />
      </IconButton>
      <IconButton color="primary">
        <Print />
      </IconButton>
      <IconButton color="primary">
        <Add />
      </IconButton>
    </Toolbar>
  );
};

export default OrderTableToolbar;
