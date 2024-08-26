import React from 'react';
import { Card, CardContent, Grid, Avatar, Typography, Button, LinearProgress, Box } from '@mui/material';
import { Message, Block } from '@mui/icons-material';
import { styled } from '@mui/system';

const useStyles = styled((theme) => ({
  root: {
    marginBottom: theme.spacing(2),
  },
  avatar: {
    width: theme.spacing(7),
    height: theme.spacing(7),
  },
  progress: {
    width: '100%',
    marginLeft: theme.spacing(1),
  },
  teamAvatar: {
    width: theme.spacing(5),
    height: theme.spacing(5),
    marginRight: theme.spacing(0.8),
  },
  button: {
    marginTop: theme.spacing(1),
    marginRight: theme.spacing(1),
  },
  column: {
    padding: theme.spacing(4),
  },
  emailColumn: {
    paddingRight: theme.spacing(8), // Увеличение отступа справа
  },
}));

function UserCard({ user }) {
  const classes = useStyles();

  return (
    <Card className={classes.root} variant="outlined">
      <CardContent>
        <Grid container spacing={4} alignItems="center" >
          <Grid item xs={12} sm={3} md={2} className={classes.column}>
            <Box display="flex" alignItems="center">
              <Avatar className={classes.avatar} src={user.avatar} />
              <Box ml={2}>
                <Typography variant="h6">{user.name}</Typography>
                <Typography variant="body2" color="textSecondary">{user.title}</Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} sm={3} md={2} className={`${classes.column} ${classes.emailColumn}`}>
            <Typography variant="body2">{`Email: ${user.email}`}</Typography>
            <Typography variant="body2">{`Phone: ${user.phone}`}</Typography>
          </Grid>
          <Grid item xs={12} sm={3} md={2} className={classes.column}>
            <Typography variant="body2">{`Location: ${user.location}`}</Typography>
            <Box display="flex" alignItems="center">
              {user.team.map((member, index) => (
                <Avatar key={index} className={classes.teamAvatar} src={member.avatar} />
              ))}
            </Box>
          </Grid>
          <Grid item xs={12} sm={3} md={2} className={classes.column}>
            <Box display="flex" alignItems="center">
              <Typography variant="body2">Progress</Typography>
              <LinearProgress className={classes.progress} variant="determinate" value={user.progress} />
              <Typography variant="body2" color="textSecondary" style={{ marginLeft: 10 }}>{`${user.progress}%`}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={12} md={2} className={classes.column}>
          <Button
              variant="outlined"
              size="small"
              startIcon={<Message sx={{ color: 'blue' }} />} // Добавлен цвет иконке
              className={classes.button}
            >
              Message
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              size="small"
              startIcon={<Block sx={{ color: 'red' }} />} // Добавлен цвет иконке
              className={classes.button}
            >
              Block
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

export default UserCard;
