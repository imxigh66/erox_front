import React, { useEffect, useState } from 'react';
import { Grid, Typography, TextField, Button } from '@mui/material';
import { getCurrentUser, UpdateCurrentUser } from '../../Api/authApi';
import './editAccountDetails.css'; // Импортируем стили для полей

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
    
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Prenume"
            name="firstName"
            value={userData.firstName}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            className="custom-input"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Nume"
            name="lastName"
            value={userData.lastName}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            className="custom-input"
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Nume de afișat"
            name="displayName"
            value={userData.displayName || 'vlada'}
            fullWidth
            InputProps={{
              readOnly: true,
            }}
            variant="outlined"
            className="custom-input"
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Adresă email"
            name="email"
            value={userData.email}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            className="custom-input"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Număr de telefon"
            name="phoneNumber"
            value={userData.phoneNumber}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            className="custom-input"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Oraș"
            name="city"
            value={userData.city}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            className="custom-input"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Data nașterii"
            name="birthday"
            type="date"
            value={userData.birthday}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            InputLabelProps={{
              shrink: true,
            }}
            className="custom-input"
          />
        </Grid>
        <Grid item xs={12}>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Modifică detaliile
          </Button>
        </Grid>
      </Grid>
    </>
  );
};

export default EditAccountDetails;
