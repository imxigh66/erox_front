import React, { useEffect, useState } from 'react';
import { Grid, Typography, TextField, Button } from '@mui/material';
import { getCurrentUser ,UpdateCurrentUser} from '../../Api/authApi';
import  {apiClient}  from '../../Api/authApi'; // Импортируем функцию для получения данных пользователя
 
const EditAccountDetails = () => {
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    city: '',
    phoneNumber: '',
    birthday: ''
  });

  // Загрузка данных пользователя при монтировании компонента
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await getCurrentUser();
        if (response.data) {
          setUserData({
            firstName: response.data.firstname || '',
            lastName: response.data.lastname || '',
            email: response.data.emailAddress || '',
            city: response.data.currentCity || '',
            phoneNumber: response.data.phone || '',
            birthday: response.data.dateOfBirth || ''
          });
        }
      } catch (error) {
        console.error("Error fetching user data", error);
      }
    };

    fetchUserData();
  }, []);

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await UpdateCurrentUser({
        firstname: userData.firstName,
        lastname: userData.lastName,
        emailAddress: userData.email,
        phone: userData.phoneNumber,
        dateOfBirth: userData.birthday,
        currentCity: userData.city
      });
      alert('User details updated successfully');
      
     
    } catch (error) {
      console.error("Error updating user details", error);
    }
  };

  return (
    <>
      <Typography variant="h6" gutterBottom>Edit Account Details</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            label="FirstName"
            name="firstName"
            value={userData.firstName}
            onChange={handleChange}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Email address"
            name="email"
            value={userData.email}
            onChange={handleChange}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="LastName"
            name="lastName"
            value={userData.lastName}
            onChange={handleChange}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="City"
            name="city"
            value={userData.city}
            onChange={handleChange}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Phone number"
            name="phoneNumber"
            value={userData.phoneNumber}
            onChange={handleChange}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Birthday"
            name="birthday"
            value={userData.birthday}
            onChange={handleChange}
            fullWidth
          />
        </Grid>
        <Grid item xs={12}>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Change Details
          </Button>
        </Grid>
      </Grid>
    </>
  );
};

export default EditAccountDetails;