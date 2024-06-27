import React from 'react';
import { Container, Box, Avatar, Typography, TextField, FormControlLabel, Checkbox, Button, Link, Grid } from '@mui/material';
import { LockOutlined as LockOutlinedIcon, Facebook as FacebookIcon, GitHub as GitHubIcon, Google as GoogleIcon } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom'; // Импортируем Link из react-router-dom
import './SignIn.css';

function SignIn() {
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
        <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Sign in
        </Typography>
        <Box component="form" noValidate sx={{ mt: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <FacebookIcon sx={{ m: 1, cursor: 'pointer', color: '#3b5998' }} />
            <GitHubIcon sx={{ m: 1, cursor: 'pointer', color: '#333' }} />
            <GoogleIcon sx={{ m: 1, cursor: 'pointer', color: '#db4a39' }} />
          </Box>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoComplete="email"
            autoFocus
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            id="password"
            autoComplete="current-password"
          />
          <FormControlLabel
            control={<Checkbox value="remember" color="primary" />}
            label="Remember me"
          />
          <Button
            component={RouterLink} // Используем Link из react-router-dom
            to="/account" // Ссылка на страницу аккаунта
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Sign In
          </Button>
          <Button
            component={RouterLink} // Используем Link из react-router-dom
            to="/admin" // Ссылка на страницу админ панели
            color="inherit"
            fullWidth
            sx={{ mt: 1, mb: 2 }}
          >
            Admin
          </Button>
          <Grid container>
            <Grid item xs>
              <Link href="#" variant="body2">
                Forgot password?
              </Link>
            </Grid>
            <Grid item>
              <Link component={RouterLink} to="/signup" variant="body2">
                {"Don't have an account? Sign Up"}
              </Link>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
}

export default SignIn;
