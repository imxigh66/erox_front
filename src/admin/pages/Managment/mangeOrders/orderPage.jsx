import React, { useState } from 'react';
import { Paper, Grid, TextField, Typography } from '@mui/material';
import { styled } from '@mui/system';
import OrderTable from './orderTable';
import OrderTableToolbar from './orderTableToolbar';

const Container = styled(Paper)({
  padding: '24px',
});

const SearchGrid = styled(Grid)({
  marginBottom: '24px',
});

const Title = styled(Typography)({
  marginBottom: '24px',
});

const OrderPage = () => {
  const [search, setSearch] = useState('');

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };

  return (
    <Container>
      <Title variant="h5">Order List</Title>
      <SearchGrid container spacing={3}>
        <Grid item xs={12}>
          <TextField
            label="Search Order"
            variant="outlined"
            fullWidth
            value={search}
            onChange={handleSearch}
          />
        </Grid>
      </SearchGrid>
      <OrderTableToolbar />
      <OrderTable search={search} />
    </Container>
  );
};

export default OrderPage;
