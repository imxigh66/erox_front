import React from 'react';
import { Container, Box, TextField, Button, Link, Typography, Grid } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import './signUp.css';

const SignUp = () => {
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
        <Box component="form" noValidate sx={{ mt: 3 }}>
          <TextField
            variant="outlined"
            required
            fullWidth
            id="firstName"
            label="Имя"
            name="firstName"
            autoComplete="fname"
            margin="normal"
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
          />
          <TextField
            variant="outlined"
            required
            fullWidth
            id="surname"
            label="Отчество"
            name="surname"
            autoComplete="surname"
            margin="normal"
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
            error={false} // Установите true, если хотите показать ошибку
            helperText="Phone number is invalid" // Текст ошибки
          />
          <TextField
            variant="outlined"
            required
            fullWidth
            id="email"
            label="Эмайл"
            name="email"
            autoComplete="email"
            margin="normal"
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
          />
          <TextField
            variant="outlined"
            required
            fullWidth
            name="confirmPassword"
            label="Повторите пароль"
            type="password"
            id="confirmPassword"
            autoComplete="confirm-password"
            margin="normal"
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            sx={{ mt: 3, mb: 2 }}
          >
            Зарегистрироваться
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
