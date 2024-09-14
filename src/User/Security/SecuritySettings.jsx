import React, { useState } from 'react';
import { Box, Button, Grid, Paper, TextField, Typography, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import './securitySettings.css'; // Импортируем CSS для кастомных стилей
import { сhangePassword, deleteAccount } from '../../../Api/authApi'; // Импортируем функцию для смены пароля и удаления аккаунта
import { useNavigate } from 'react-router-dom'; // Для перенаправления

const SecuritySettings = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [openDialog, setOpenDialog] = useState(false); // Состояние для модального окна подтверждения
  const navigate = useNavigate(); // Для навигации

  // Обработчик смены пароля
  const handleChangePassword = async () => {
    if (newPassword !== confirmNewPassword) {
      alert("New password and confirmation do not match!");
      return;
    }

    try {
      const response = await сhangePassword({
        currentPassword,
        newPassword,
        confirmNewPassword
      });

      if (response.status === 204) {
        alert("Password changed successfully!");
      } else {
        alert("Failed to change password.");
      }
    } catch (error) {
      console.error("Error changing password:", error);
      alert("An error occurred while changing password.");
    }
  };

  const handleDeleteAccount = async () => {
    try {
      const response = await deleteAccount();
      if (response.status === 204) { // Обработка успешного ответа с кодом 204
        alert("Account deleted successfully!");
        navigate('/signin'); // Перенаправление на страницу входа после удаления
      } else {
        alert("Failed to delete account.");
        console.error("Delete account response:", response); // Логируем ответ для диагностики
      }
    } catch (error) {
      console.error("Error deleting account:", error);
      alert("An error occurred while deleting account.");
    }
  };
  
  // Открытие модального окна
  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  // Закрытие модального окна
  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  return (
    <Grid container spacing={3} className="security-settings-container">
      <Grid item xs={12} md={8}>
        <Paper className="security-settings-paper">
          <Typography variant="h6" gutterBottom>Change Password</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Current password"
                type="password"
                variant="outlined"
                className="custom-input"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)} // Обновляем состояние
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="New Password"
                type="password"
                variant="outlined"
                className="custom-input"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)} // Обновляем состояние
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Re-enter New Password"
                type="password"
                variant="outlined"
                className="custom-input"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)} // Обновляем состояние
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                variant="contained"
                color="primary"
                className="custom-button"
                onClick={handleChangePassword} // Вызываем обработчик смены пароля
              >
                Change Password
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Grid>
      <Grid item xs={12} md={4}>
        <Paper className="security-settings-paper">
          <Typography variant="h6" gutterBottom>Delete Account</Typography>
          <Typography variant="body2" gutterBottom>
            To deactivate your account, first delete its resources. If you are the only owner of any teams, either assign another owner or deactivate the team.
          </Typography>
          <Button
            variant="contained"
            color="error"
            className="custom-button"
            onClick={handleOpenDialog} // Открываем модальное окно для подтверждения удаления
          >
            Deactivate Account
          </Button>
        </Paper>
      </Grid>

      {/* Модальное окно подтверждения удаления аккаунта */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
      >
        <DialogTitle>Confirm Account Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete your account? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            Cancel
          </Button>
          <Button onClick={handleDeleteAccount} color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  );
};

export default SecuritySettings;
