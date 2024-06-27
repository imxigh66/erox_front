import React from 'react';
import { Container, Grid, Paper, Tabs, Tab, Typography } from '@mui/material';
import ProfilePicture from './profilePicture';
import EditAccountDetails from './editAccountDetails';
import TabPanel from './tabPanel';

const UserProfile = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom>Account</Typography>
      <Paper>
        <Tabs value={value} onChange={handleChange} indicatorColor="primary" textColor="primary">
          <Tab label="Profile" />
          <Tab label="Billing" />
          <Tab label="Security" />
          <Tab label="Notifications" />
        </Tabs>
        <TabPanel value={value} index={0}>
          <Grid container spacing={3} style={{ padding: '20px' }}>
            <Grid item xs={12} md={4}>
              <ProfilePicture />
            </Grid>
            <Grid item xs={12} md={8}>
              <EditAccountDetails />
            </Grid>
          </Grid>
        </TabPanel>
        {/* Добавьте панели для других вкладок по аналогии */}
      </Paper>
    </Container>
  );
};

export default UserProfile;
