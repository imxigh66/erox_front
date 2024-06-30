import React from 'react';
import { Box, Button, Grid, Paper, TextField, Typography } from '@mui/material';

const SecuritySettings = () => (
  <Grid container spacing={3} style={{ padding: '20px' }}>
    <Grid item xs={12} md={8}>
      <Paper style={{ padding: '20px' }}>
        <Typography variant="h6" gutterBottom>Change Password</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Current password"
              type="password"
              variant="outlined"
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="New Password"
              type="password"
              variant="outlined"
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Re-enter New Password"
              type="password"
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained" color="primary">Change Password</Button>
          </Grid>
        </Grid>
      </Paper>
    </Grid>
    <Grid item xs={12} md={4}>
      <Paper style={{ padding: '20px' }}>
        <Typography variant="h6" gutterBottom>Delete Account</Typography>
        <Typography variant="body2" gutterBottom>
          To deactivate your account, first delete its resources. If you are the only owner of any teams, either assign another owner or deactivate the team.
        </Typography>
        <Button variant="contained" color="error">Deactivate Account</Button>
      </Paper>
    </Grid>
  </Grid>
);

export default SecuritySettings;
