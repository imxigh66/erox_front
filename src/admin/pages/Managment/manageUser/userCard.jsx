import React from 'react';
import { Card, CardContent, Avatar, Typography, Box } from '@mui/material';

const UserCard = ({ user }) => {
  return (
    <Card variant="outlined" sx={{ marginBottom: '16px', width: '100%' }}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between" flexWrap={{ xs: 'wrap', md: 'nowrap' }}> {/* flexWrap для мобильной версии */}
          <Box display="flex" alignItems="center" sx={{ marginRight: { xs: '0', md: '32px' }, flex: 1, marginBottom: { xs: '16px', md: '0' } }}>
            <Avatar sx={{ width: { xs: '56px', md: '72px' }, height: { xs: '56px', md: '72px' }, marginRight: { xs: '16px', md: '24px' } }} src={user.avatar} />
            <Box>
              <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}>{`${user.basicinfo.firstname} ${user.basicinfo.lastname}`}</Typography>
              <Typography variant="body2" color="textSecondary">{user.basicinfo.currentCity}</Typography>
            </Box>
          </Box>
          <Box display="flex" flexDirection="column" sx={{ marginRight: { xs: '0', md: '32px' }, flex: 1 }}>
            <Typography variant="body2">{`Email: ${user.basicinfo.emailAddress}`}</Typography>
            <Typography variant="body2">{`Phone: ${user.basicinfo.phone}`}</Typography>
            <Typography variant="body2">{`Date of Birth: ${new Date(user.basicinfo.dateOfBirth).toLocaleDateString()}`}</Typography>
          </Box>
          <Box display="flex" flexDirection="column" sx={{ flex: 1 }}>
            <Typography variant="body2">{`Date Created: ${new Date(user.dateCreated).toLocaleDateString()}`}</Typography>
            <Typography variant="body2">{`Last Modified: ${new Date(user.lastModified).toLocaleDateString()}`}</Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default UserCard;
