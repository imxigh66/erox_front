import React from 'react';
import { Grid, Typography, TextField, Button } from '@mui/material';

const EditAccountDetails = () => {
  return (
    <>
      <Typography variant="h6" gutterBottom>Edit Account Details</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField label="Name" defaultValue="JWT User" fullWidth />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField label="Helper text" fullWidth />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField label="Email address" defaultValue="name@example.com" fullWidth />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField label="Company" defaultValue="Materially Inc." fullWidth />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField label="Country" defaultValue="USA" fullWidth />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField label="Phone number" defaultValue="4578-420-410" fullWidth />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField label="Birthday" defaultValue="31/01/2001" fullWidth />
        </Grid>
        <Grid item xs={12}>
          <Button variant="contained" color="primary">Change Details</Button>
        </Grid>
      </Grid>
    </>
  );
};

export default EditAccountDetails;
