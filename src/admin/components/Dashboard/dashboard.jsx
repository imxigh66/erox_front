import React from 'react';
import { Grid } from '@mui/material';
import TotalEarnings from './total-earnings.jsx';
import TotalOrders from './total-orders.jsx';
import PopularStocks from './popular-stock.jsx';
import Diagram from './diagram.jsx';
import './dashboard.css';

function Dashboard() {
  return (
    <Grid container spacing={3} className="content full-width">
      <Grid item xs={12} md={4}>
        <TotalEarnings />
      </Grid>
      <Grid item xs={12} md={4}>
        <TotalOrders />
      </Grid>
      <Grid item xs={12}>
        <PopularStocks />
      </Grid>
      <Grid item xs={12}>
        <Diagram />
      </Grid>
    </Grid>
  );
}

export default Dashboard;
