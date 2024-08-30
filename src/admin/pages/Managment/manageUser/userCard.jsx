import React from 'react';
import { Card, CardContent, Avatar, Typography, Box } from '@mui/material';

const UserCard = ({ user }) => {
  return (
    <Card variant="outlined" sx={{ marginBottom: '16px', width: '100%' }}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" sx={{ marginRight: '32px', flex: 1 }}>
            <Avatar sx={{ width: '72px', height: '72px', marginRight: '24px' }} src={user.avatar} />
            <Box>
              <Typography variant="h6">{`${user.basicinfo.firstname} ${user.basicinfo.lastname}`}</Typography>
              <Typography variant="body2" color="textSecondary">{user.basicinfo.currentCity}</Typography>
            </Box>
          </Box>
          <Box display="flex" flexDirection="row" sx={{ marginRight: '32px', flex: 3 }}>
            <Typography variant="body2" sx={{ marginRight: '16px' }}>{`Email: ${user.basicinfo.emailAddress}`}</Typography>
            <Typography variant="body2" sx={{ marginRight: '16px' }}>{`Phone: ${user.basicinfo.phone}`}</Typography>
            <Typography variant="body2" sx={{ marginRight: '16px' }}>{`Date of Birth: ${new Date(user.basicinfo.dateOfBirth).toLocaleDateString()}`}</Typography>
          </Box>
          <Box display="flex" flexDirection="row" sx={{ flex: 2 }}>
            <Typography variant="body2" sx={{ marginRight: '16px' }}>{`Date Created: ${new Date(user.dateCreated).toLocaleDateString()}`}</Typography>
            <Typography variant="body2">{`Last Modified: ${new Date(user.lastModified).toLocaleDateString()}`}</Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default UserCard;
