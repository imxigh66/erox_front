import React from 'react';
import { Grid } from '@mui/material';
import SalesSummary from './SalesSummary.jsx';
import TopSelling from './TopSellingProducts.jsx';
import './homePageAdmin.css';
import RevenueStats from './RevenueStats';
import CntUsers from './CntUsers.jsx';
import TopClients from './TopClientsComponent.jsx';
import ErrorBoundary from '../../../ErrorBoundary.jsx'

function HomePageAdmin() {
  return (
    <Grid container spacing={3} className="home-page-content">
      {/* Контейнер для карточек продаж */}
      <SalesSummary />
      <TopSelling/>
      <RevenueStats />
      <CntUsers/>
      <ErrorBoundary>
  <TopClients />
</ErrorBoundary>

    </Grid>
  );
}

export default HomePageAdmin;
