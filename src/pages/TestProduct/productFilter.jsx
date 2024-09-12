import React, { useState } from 'react';
import { Drawer, Box, Typography, Button, Grid, List, ListItem, ListItemText } from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import './productFilter.css';

const ProductFilter = ({ onFilterChange }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };

  const handleFilterChange = (filterType, value) => {
    onFilterChange(filterType, value);
  };

  const filterContent = (
    <Box
      sx={{ width: 300, padding: '16px', backgroundColor: '#ffffff', height: '100%' }}
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
    >
      <Typography variant="h6" gutterBottom>
        Фильтры
      </Typography>
      
      {/* Фильтр для женщин */}
      <Typography variant="subtitle1" gutterBottom>
        Женщины
      </Typography>
      <Typography variant="body1">Категории</Typography>
      <List>
        <ListItem button onClick={() => handleFilterChange('category', 'Boots')}>
          <ListItemText primary="Ботинки (Boots)" />
        </ListItem>
        <ListItem button onClick={() => handleFilterChange('category', 'Cizme')}>
          <ListItemText primary="Сапоги (Cizme)" />
        </ListItem>
      </List>

      <Typography variant="body1">Размеры</Typography>
      <Grid container spacing={1}>
        {[35, 36, 37, 38, 39, 40, 41].map((size) => (
          <Grid item key={size}>
            <Button
              variant="outlined"
              onClick={() => handleFilterChange('size', size)}
              sx={{ minWidth: '40px', padding: '5px' }}
            >
              {size}
            </Button>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ my: 2 }} />

      {/* Фильтр для мужчин */}
      <Typography variant="subtitle1" gutterBottom>
        Мужчины
      </Typography>
      <Typography variant="body1">Категории</Typography>
      <List>
        <ListItem button onClick={() => handleFilterChange('category', 'Ghete')}>
          <ListItemText primary="Ботинки (Ghete)" />
        </ListItem>
        <ListItem button onClick={() => handleFilterChange('category', 'Pantofi')}>
          <ListItemText primary="Туфли (Pantofi)" />
        </ListItem>
      </List>

      <Typography variant="body1">Размеры</Typography>
      <Grid container spacing={1}>
        {[40, 41, 42, 43, 44, 45, 46].map((size) => (
          <Grid item key={size}>
            <Button
              variant="outlined"
              onClick={() => handleFilterChange('size', size)}
              sx={{ minWidth: '40px', padding: '5px' }}
            >
              {size}
            </Button>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ my: 2 }} />

      {/* Общий фильтр по цене */}
      <Typography variant="subtitle1" gutterBottom>
        Цена
      </Typography>
      <List>
        <ListItem button onClick={() => handleFilterChange('price', '0-50')}>
          <ListItemText primary="₽0 - ₽50" />
        </ListItem>
        <ListItem button onClick={() => handleFilterChange('price', '51-100')}>
          <ListItemText primary="₽51 - ₽100" />
        </ListItem>
        <ListItem button onClick={() => handleFilterChange('price', '101-150')}>
          <ListItemText primary="₽101 - ₽150" />
        </ListItem>
        <ListItem button onClick={() => handleFilterChange('price', '151-200')}>
          <ListItemText primary="₽151 - ₽200" />
        </ListItem>
      </List>

      <Button
        variant="contained"
        color="primary"
        onClick={toggleDrawer(false)}
        sx={{ marginTop: '16px', width: '100%' }}
      >
        Done
      </Button>
    </Box>
  );

  return (
    <div className="product-filter-container">
      <Button
        onClick={toggleDrawer(true)}
        startIcon={<FilterListIcon sx={{ color: '#000' }} />}
        sx={{
          color: '#000',
          borderColor: '#000',
          backgroundColor: 'transparent',
          '&:hover': {
            backgroundColor: '#f0f0f0',
          },
        }}
      >
        Фильтры
      </Button>

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        sx={{ '& .MuiDrawer-paper': { backgroundColor: '#ffffff' } }}
      >
        {filterContent}
      </Drawer>
    </div>
  );
};

export default ProductFilter;
