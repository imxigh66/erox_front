import React, { useState } from 'react';
import { Container, Box, TextField, Button, Link, Typography, Grid } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import './signUp.css';
import { registerUser } from '../../../Api/authApi'; 

const SignUp = () => {
  const [formData, setFormData] = useState({
    userName: '',
    firstName: '',
    lastName: '',
    phone: '',
    dateOfBirth: '',
    city: '',
    password: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const userPayload = {
      username: formData.userName,
      password: formData.password,
      firstName: formData.firstName,
      lastName: formData.lastName,
      dateOfBirth: formData.dateOfBirth, // Дату можно обработать как требуется
      phone: formData.phone,
      currentCity: formData.city,
    };

    try {
      await registerUser(userPayload); // Отправка данных на сервер
      setSuccess('Регистрация прошла успешно!');
    } catch (err) {
      setError('Ошибка при регистрации. Попробуйте еще раз.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Typography component="h1" variant="h5">
          Регистрация
        </Typography>
        <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 3 }}>
          {error && <Typography color="error">{error}</Typography>}
          {success && <Typography color="primary">{success}</Typography>}
          <TextField
            variant="outlined"
            required
            fullWidth
            id="userName"
            label="Username"
            name="userName"
            autoComplete="uname"
            margin="normal"
            value={formData.userName}
            onChange={handleChange}
          />
          <TextField
            variant="outlined"
            required
            fullWidth
            id="firstName"
            label="Имя"
            name="firstName"
            autoComplete="fname"
            margin="normal"
            value={formData.firstName}
            onChange={handleChange}
          />
          <TextField
            variant="outlined"
            required
            fullWidth
            id="lastName"
            label="Фамилия"
            name="lastName"
            autoComplete="lname"
            margin="normal"
            value={formData.lastName}
            onChange={handleChange}
          />
          <TextField
            variant="outlined"
            required
            fullWidth
            id="phone"
            label="Телефон"
            name="phone"
            autoComplete="phone"
            margin="normal"
            value={formData.phone}
            onChange={handleChange}
          />
          <TextField
            variant="outlined"
            required
            fullWidth
            id="dateOfBirth"
            label="Дата рождения"
            name="dateOfBirth"
            autoComplete="bday"
            margin="normal"
            value={formData.dateOfBirth}
            onChange={handleChange}
          />
          <TextField
            variant="outlined"
            required
            fullWidth
            id="city"
            label="Город"
            name="city"
            autoComplete="city"
            margin="normal"
            value={formData.city}
            onChange={handleChange}
          />
          <TextField
            variant="outlined"
            required
            fullWidth
            name="password"
            label="Пароль"
            type="password"
            id="password"
            autoComplete="current-password"
            margin="normal"
            value={formData.password}
            onChange={handleChange}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            sx={{ mt: 3, mb: 2 }}
            disabled={loading}
          >
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}
          </Button>
          <Box display="flex" justifyContent="space-between">
            <Link component={RouterLink} to="/signin" variant="body2">
              Есть аккаунт? Войти
            </Link>
            <Link component={RouterLink} to="/forgot-password" variant="body2">
              Забыли пароль? Восстановить
            </Link>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default SignUp;
