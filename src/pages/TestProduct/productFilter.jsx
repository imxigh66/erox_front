import React, { useState } from 'react';
import { Drawer, Box, Typography, Button, List, ListItem, ListItemText } from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import { useTranslation } from 'react-i18next'; // Import useTranslation hook
import './productFilter.css';

const ProductFilter = ({ onFilterChange }) => {
  const { t } = useTranslation(); // Use the translation hook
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
        {t('filters')}
      </Typography>

      {/* Filter for women (sex=0) */}
      <Typography variant="subtitle1" gutterBottom>
        {t('womenf')}
      </Typography>
      <List>
        <ListItem button onClick={() => { handleFilterChange('categoryName', 'Boots'); handleFilterChange('sex', 0); }}>
          <ListItemText primary={t('boots_women')} />
        </ListItem>
        <ListItem button onClick={() => { handleFilterChange('categoryName', 'Cizme'); handleFilterChange('sex', 0); }}>
          <ListItemText primary={t('cizme_women')} />
        </ListItem>
      </List>

      <Box sx={{ my: 2 }} />

      {/* Filter for men (sex=1) */}
      <Typography variant="subtitle1" gutterBottom>
        {t('menf')}
      </Typography>
      <List>
        <ListItem button onClick={() => { handleFilterChange('categoryName', 'Ghete'); handleFilterChange('sex', 1); }}>
          <ListItemText primary={t('ghete_men')} />
        </ListItem>
        <ListItem button onClick={() => { handleFilterChange('categoryName', 'Pantofi'); handleFilterChange('sex', 1); }}>
          <ListItemText primary={t('pantofi_men')} />
        </ListItem>
      </List>

      <Button
        variant="contained"
        color="primary"
        onClick={toggleDrawer(false)}
        sx={{ marginTop: '16px', width: '100%' }}
      >
        {t('done')}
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
        {t('filters')}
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
