import React, { useState } from 'react';
import { Box, Button, Grid, Paper, TextField, Typography, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import './securitySettings.css';
import { сhangePassword, deleteAccount } from '../../../Api/authApi';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; // Импортируем хук для перевода

const SecuritySettings = () => {
  const { t } = useTranslation(); // Используем хук для перевода
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const navigate = useNavigate();

  const handleChangePassword = async () => {
    if (newPassword !== confirmNewPassword) {
      alert(t('passwordMismatch')); // Перевод для несоответствия паролей
      return;
    }

    try {
      const response = await сhangePassword({
        currentPassword,
        newPassword,
        confirmNewPassword
      });

      if (response.status === 204) {
        alert(t('passwordChangeSuccess')); // Перевод для успешной смены пароля
      } else {
        alert(t('passwordChangeError')); // Перевод для ошибки смены пароля
      }
    } catch (error) {
      console.error("Error changing password:", error);
      alert(t('passwordChangeError'));
    }
  };

  const handleDeleteAccount = async () => {
    try {
      const response = await deleteAccount();
      if (response.status === 204) {
        alert(t('accountDeleteSuccess')); // Перевод для успешного удаления аккаунта
        navigate('/signin');
      } else {
        alert(t('accountDeleteError')); // Перевод для ошибки удаления аккаунта
        console.error("Delete account response:", response);
      }
    } catch (error) {
      console.error("Error deleting account:", error);
      alert(t('accountDeleteError'));
    }
  };

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  return (
    <Grid container spacing={3} className="security-settings-container">
      <Grid item xs={12} md={8}>
        <Paper className="security-settings-paper">
          <Typography variant="h6" gutterBottom>{t('changePassword')}</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label={t('currentPassword')}
                type="password"
                variant="outlined"
                className="custom-input"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label={t('newPassword')}
                type="password"
                variant="outlined"
                className="custom-input"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label={t('reenterNewPassword')}
                type="password"
                variant="outlined"
                className="custom-input"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                variant="contained"
                color="primary"
                className="custom-button"
                onClick={handleChangePassword}
              >
                {t('changePasswordButton')}
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Grid>
      <Grid item xs={12} md={4}>
        <Paper className="security-settings-paper">
          <Typography variant="h6" gutterBottom>{t('deleteAccount')}</Typography>
          <Typography variant="body2" gutterBottom>
            {t('deleteAccountDescription')}
          </Typography>
          <Button
            variant="contained"
            color="error"
            className="custom-button"
            onClick={handleOpenDialog}
          >
            {t('deactivateAccount')}
          </Button>
        </Paper>
      </Grid>

      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>{t('confirmDeletion')}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {t('deletionWarning')}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            {t('cancel')}
          </Button>
          <Button onClick={handleDeleteAccount} color="error">
            {t('delete')}
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  );
};

export default SecuritySettings;
