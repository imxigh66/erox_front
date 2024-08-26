import React, { useState } from 'react';
import { Paper, Grid, TextField, Typography } from '@mui/material';
import { styled } from '@mui/system';
import ProductTable from './productTable';
import ProductTableToolbar from './productTableToolbar';
import AddProductDrawer from './addProductDrawer';

const Container = styled(Paper)(({ theme }) => ({
  padding: '40px', // Увеличен padding для контейнера
  backgroundColor: 'transparent', // Сделан прозрачный фон
  boxShadow: 'none', // Убраны тени
  [theme.breakpoints.down('sm')]: {
    padding: '20px',
  },
}));

const SearchGrid = styled(Grid)(({ theme }) => ({
  marginBottom: '32px', // Увеличен нижний отступ для поля поиска
  [theme.breakpoints.down('sm')]: {
    marginBottom: '16px',
  },
}));

const Title = styled(Typography)(({ theme }) => ({
  fontSize: '2rem', // Увеличен размер шрифта заголовка
  marginBottom: '32px', // Увеличен нижний отступ для заголовка
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.5rem',
    marginBottom: '16px',
  },
}));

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
      <Title variant="h4">Product</Title> {/* Увеличен размер заголовка */}
      <SearchGrid container spacing={3}> {/* Увеличен gap между grid элементами */}
        <Grid item xs={12}>
          <TextField
            label="Search Product"
            variant="outlined"
            fullWidth
            value={search}
            onChange={handleSearch}
            sx={{ fontSize: '1.2rem', padding: '10px' }} // Увеличен размер шрифта и padding для поля поиска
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
