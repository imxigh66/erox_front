import React from 'react';
import { Box, Grid, Paper, Typography, Button } from '@mui/material';

const BillingSummary = () => (
  <Grid container spacing={3}>
    <Grid item xs={12} md={4}>
      <Paper style={{ padding: '20px', backgroundColor: '#ffe6e6' }}>
        <Typography variant="h6">Bill Due</Typography>
        <Typography variant="h4">$150.00</Typography>
        <Button variant="contained" color="secondary">Pay Now</Button>
      </Paper>
    </Grid>
    <Grid item xs={12} md={4}>
      <Paper style={{ padding: '20px', backgroundColor: '#fff5cc' }}>
        <Typography variant="h6">Total Credits</Typography>
        <Typography variant="h4">1570 GB</Typography>
        <Button variant="text">Full Report</Button>
      </Paper>
    </Grid>
    <Grid item xs={12} md={4}>
      <Paper style={{ padding: '20px', backgroundColor: '#ccffcc' }}>
        <Typography variant="h6">Plan</Typography>
        <Typography variant="h4">Basic</Typography>
        <Button variant="text">Upgrade?</Button>
      </Paper>
    </Grid>
  </Grid>
);

export default BillingSummary;
