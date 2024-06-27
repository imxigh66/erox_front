import React from 'react';
import { Paper, Avatar, Typography, Button } from '@mui/material';

const ProfilePicture = () => {
  return (
    <Paper style={{ padding: '20px', textAlign: 'center' }}>
      <Avatar alt="User Avatar" src="path_to_avatar_image.jpg" style={{ width: 100, height: 100, margin: '0 auto 10px' }} />
      <Typography variant="body1" gutterBottom>Upload/Change Your Profile Image</Typography>
      <Button variant="contained" color="primary">Upload Avatar</Button>
    </Paper>
  );
};

export default ProfilePicture;
