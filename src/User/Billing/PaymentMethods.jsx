import React from 'react';
import { Box, Typography, Button, Grid, Paper } from '@mui/material'; // Добавлен импорт Paper

const PaymentMethods = () => (
  <Box style={{ marginTop: '20px', marginBottom: '20px' }}>
    <Typography variant="h6" gutterBottom>Payment Methods</Typography>
    <Button variant="contained" color="primary" style={{ marginBottom: '10px' }}>Add New Method</Button>
    <Grid container spacing={2}>
      {/* Повторите это для каждого метода оплаты */}
      <Grid item xs={12}>
        <Paper style={{ padding: '10px', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Visa card Ending in 5269 07XX XXXX 8110</Typography>
          <Box>
            <Button variant="text">Default</Button>
            <Button variant="text">Edit</Button>
          </Box>
        </Paper>
      </Grid>
      {/* Добавьте другие методы оплаты здесь */}
    </Grid>
  </Box>
);

export default PaymentMethods;
