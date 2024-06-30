import React from 'react';
import { Container, Grid, Paper, Tabs, Tab, Typography, Box } from '@mui/material';
import ProfilePicture from './profilePicture';
import EditAccountDetails from './editAccountDetails';
import TabPanel from './tabPanel';
import BillingSummary from './Billing/BillingSummary';
import PaymentMethods from './Billing/PaymentMethods';
import BillingHistory from './Billing/BillingHistory';
import SecuritySettings from './Security/SecuritySettings';
import './userProfile.css'; // Импорт CSS файла

const UserProfile = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Container maxWidth="lg" className="user-profile-container">
      <Typography variant="h4" gutterBottom className="user-profile-title">Account</Typography>
      <Paper className="user-profile-paper">
        <Tabs 
          value={value} 
          onChange={handleChange} 
          indicatorColor="primary" 
          textColor="primary" 
          className="user-profile-tabs"
        >
          <Tab label="Profile" />
          <Tab label="Billing" />
          <Tab label="Security" />
          <Tab label="Notifications" />
        </Tabs>
        <TabPanel value={value} index={0} className="user-profile-tab-panel">
          <Grid container spacing={3} className="user-profile-section">
            <Grid item xs={12} md={4}>
              <ProfilePicture />
            </Grid>
            <Grid item xs={12} md={8}>
              <EditAccountDetails />
            </Grid>
          </Grid>
        </TabPanel>
        <TabPanel value={value} index={1} className="user-profile-tab-panel">
          <Box className="user-profile-section">
            <BillingSummary />
            <PaymentMethods />
            <BillingHistory />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={2} className="user-profile-tab-panel">
          <SecuritySettings />
        </TabPanel>
        {/* Добавьте панели для других вкладок по аналогии */}
      </Paper>
    </Container>
  );
};

export default UserProfile;