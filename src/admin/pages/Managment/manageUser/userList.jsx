import React from 'react';
import { Grid, TextField, Paper, Typography, Box, Pagination } from '@mui/material';
import UserCard from './userCard.jsx';

const users = [
  {
    name: 'Elnora',
    title: 'Lead Marketing Facilitator',
    email: 'Reid_OConnell4@yahoo.com',
    phone: '506-654-1653',
    location: 'Saucerize',
    progress: 78,
    team: [
      { name: 'User1', avatar: 'user1.jpg' },
      { name: 'User2', avatar: 'user2.jpg' }
    ],
    avatar: 'elnora.jpg'
  },
  {
    name: 'Hirohito',
    title: 'Investor Creative Liaison',
    email: 'Conner22@hotmail.com',
    phone: '673-157-1670',
    location: 'Port Narcos',
    progress: 78,
    team: [
      { name: 'User3', avatar: 'user3.jpg' },
      { name: 'User4', avatar: 'user4.jpg' }
    ],
    avatar: 'hirohito.jpg'
  },
  {
    name: 'Kathie',
    title: 'Human Accountability Strategist',
    email: 'Dangelo40@company.com',
    phone: '506-654-1653',
    location: 'Saucerize',
    progress: 78,
    team: [
      { name: 'User5', avatar: 'user5.jpg' },
      { name: 'User6', avatar: 'user6.jpg' }
    ],
    avatar: 'kathie.jpg'
  },
];

function UserList() {
  return (
    <Paper style={{ padding: '20px', backgroundColor: 'transparent', boxShadow: 'none' }}>
      <Typography variant="h5" gutterBottom>List</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <TextField
            label="Search"
            variant="outlined"
            fullWidth
            style={{ marginBottom: '20px' }}
          />
        </Grid>
        {users.map((user, index) => (
          <Grid item xs={12} key={index}>
            <UserCard user={user} />
          </Grid>
        ))}
        <Grid item xs={12}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Pagination count={10} page={1} onChange={() => {}} />
            <Typography variant="body2">10 Rows</Typography>
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
}

export default UserList;
