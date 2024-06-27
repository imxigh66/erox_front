import React, { useState } from 'react';
import { Paper, Grid, TextField, Typography } from '@mui/material';
import { styled } from '@mui/system';
import ProductTable from './productTable';
import ProductTableToolbar from './productTableToolbar';
import AddProductDrawer from './addProductDrawer';

const Container = styled(Paper)({
  padding: '24px',
});

const SearchGrid = styled(Grid)({
  marginBottom: '24px',
});

const Title = styled(Typography)({
  marginBottom: '24px',
});

const ProductPage = () => {
  const [search, setSearch] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <Container>
      <Title variant="h5">Product</Title>
      <SearchGrid container spacing={3}>
        <Grid item xs={12}>
          <TextField
            label="Search Product"
            variant="outlined"
            fullWidth
            value={search}
            onChange={handleSearch}
          />
        </Grid>
      </SearchGrid>
      <ProductTableToolbar onAddProduct={toggleDrawer} />
      <ProductTable search={search} />
      <AddProductDrawer open={drawerOpen} onClose={toggleDrawer} />
    </Container>
  );
};

export default ProductPage;
