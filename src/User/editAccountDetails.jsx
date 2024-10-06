import React, { useEffect, useState } from 'react';
import { Grid, TextField, Button } from '@mui/material';
import { getCurrentUser, UpdateCurrentUser } from '../../Api/authApi';
import { useTranslation } from 'react-i18next'; // Импортируем хук для переводов
import './editAccountDetails.css'; // Импортируем стили

const EditAccountDetails = () => {
  const { t } = useTranslation(); // Используем хук для переводов
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    city: '',
    phoneNumber: '',
    birthday: ''
  });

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
      alert(t('editAccount.updateDetailsSuccess')); // Сообщение об успешном обновлении
    } catch (error) {
      console.error("Error updating user details", error);
    }
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6}>
        <TextField
          label={t('editAccount.firstName')} // Перевод метки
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
          label={t('editAccount.lastName')} // Перевод метки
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
          label={t('editAccount.email')} // Перевод метки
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
          label={t('editAccount.phoneNumber')} // Перевод метки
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
          label={t('editAccount.city')} // Перевод метки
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
          label={t('editAccount.birthday')} // Перевод метки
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
          {t('editAccount.updateDetails')} {/* Перевод кнопки */}
        </Button>
      </Grid>
    </Grid>
  );
};

export default EditAccountDetails;
