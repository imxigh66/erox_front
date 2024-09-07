import React from 'react';
import { Grid } from '@mui/material';
import SalesSummary from './SalesSummary.jsx';
import './homePageAdmin.css';

function HomePageAdmin() {
  return (
    <Grid container spacing={3} className="home-page-content">
      {/* Контейнер для карточек продаж */}
      <SalesSummary />
    </Grid>
  );
}

export default HomePageAdmin;
