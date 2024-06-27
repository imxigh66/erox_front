// src/user/userPage/myDetails/myDetail.jsx
import React from 'react';
import { Container, Typography, TextField, Button, RadioGroup, FormControlLabel, Radio, Box } from '@mui/material';

const MyDetails = () => {
  return (
    <Container component="main" maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          MY DETAILS
        </Typography>
        <Typography variant="body1" gutterBottom>
          Feel free to edit any of your details below so your ASOS account is totally up to date. (* Indicates a required field).
        </Typography>
        <Box component="form" noValidate sx={{ mt: 3 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="firstName"
            label="First Name"
            name="firstName"
            autoComplete="given-name"
            autoFocus
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="lastName"
            label="Last Name"
            name="lastName"
            autoComplete="family-name"
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoComplete="email"
          />
          <Typography variant="body2" sx={{ mt: 2 }}>
            DATE OF BIRTH*
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              margin="normal"
              required
              id="day"
              label="Day"
              name="day"
              type="number"
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              margin="normal"
              required
              id="month"
              label="Month"
              name="month"
              select
              SelectProps={{ native: true }}
            >
              <option value="January">January</option>
              <option value="February">February</option>
              <option value="March">March</option>
              <option value="April">April</option>
              <option value="May">May</option>
              <option value="June">June</option>
              <option value="July">July</option>
              <option value="August">August</option>
              <option value="September">September</option>
              <option value="October">October</option>
              <option value="November">November</option>
              <option value="December">December</option>
            </TextField>
            <TextField
              margin="normal"
              required
              id="year"
              label="Year"
              name="year"
              type="number"
              InputLabelProps={{ shrink: true }}
            />
          </Box>
          <Typography variant="body2" sx={{ mt: 2 }}>
            MOSTLY INTERESTED IN*
          </Typography>
          <RadioGroup row name="gender" defaultValue="womenswear">
            <FormControlLabel value="womenswear" control={<Radio />} label="Womenswear" />
            <FormControlLabel value="menswear" control={<Radio />} label="Menswear" />
          </RadioGroup>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            SAVE CHANGES
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default MyDetails;
