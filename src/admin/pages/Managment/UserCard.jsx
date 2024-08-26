import React from 'react';
import { Card, CardContent, Typography, Button, Grid } from '@mui/material';

const UserCard = ({ user, orders }) => {
  return (
    <Card sx={{ backgroundColor: 'transparent', boxShadow: 'none' }}>
      <CardContent>
        <Grid container spacing={2} alignItems="center">
          <Grid item>
            <img src={user.avatar} alt={user.name} style={{ borderRadius: '50%', width: '60px' }} />
          </Grid>
          <Grid item xs>
            <Typography variant="h6">{user.name}</Typography>
            <Typography variant="subtitle2">{user.title}</Typography>
            <Typography variant="body2">{user.description}</Typography>
            <Typography variant="body2">
              <strong>Email:</strong> {user.email}
            </Typography>
            <Typography variant="body2">
              <strong>Phone:</strong> {user.phone}
            </Typography>
            <Typography variant="body2">
              <strong>Location:</strong> {user.location}
            </Typography>
          </Grid>
        </Grid>
        <Grid container spacing={2} alignItems="center" style={{ marginTop: '10px' }}>
          <Button variant="outlined" size="small">
            Message
          </Button>
          <Button variant="outlined" color="secondary" size="small" style={{ marginLeft: '10px' }}>
            Block
          </Button>
        </Grid>
        <Typography variant="h6" style={{ marginTop: '20px' }}>
          Orders
        </Typography>
        {orders.map((order) => (
          <div key={order.id}>
            <Typography variant="body2">
              <strong>Order ID:</strong> {order.id}
            </Typography>
            <Typography variant="body2">
              <strong>Status:</strong> {order.status}
            </Typography>
            <Typography variant="body2">
              <strong>Date:</strong> {order.registered}
            </Typography>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default UserCard;
