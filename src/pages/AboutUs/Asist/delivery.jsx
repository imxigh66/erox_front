import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next'; // Подключаем хук перевода
import './delivery.css'; // Подключаем стили

const Delivery = () => {
  const { t } = useTranslation(); // Используем хук для перевода

  return (
    <Box className="delivery-container">
      <Typography variant="h4" className="delivery-title">
        {t('warrantyTitle')}
      </Typography>
      <Typography variant="body1" className="delivery-text">
        {t('warrantyText')}
      </Typography>
      <Typography variant="h6" className="delivery-subtitle">
        {t('warrantyRules')}
      </Typography>

      <ul className="delivery-list">
        {t('warrantyConditions', { returnObjects: true }).map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <Typography variant="body1" className="delivery-text">
        {t('warrantyClaim')}
      </Typography>
      <Typography variant="body1" className="delivery-text">
        {t('hiddenDefects')}
      </Typography>

      <Typography variant="h6" className="delivery-subtitle">
        {t('returnConditionsTitle')}
      </Typography>

      <ul className="delivery-list">
        {t('returnConditions2', { returnObjects: true }).map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <Typography variant="h6" className="delivery-subtitle">
        {t('warrantyExclusionsTitle')}
      </Typography>

      <ul className="delivery-list">
        {t('warrantyExclusions', { returnObjects: true }).map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <Typography variant="h6" className="delivery-subtitle">
        {t('additionalInfoTitle')}
      </Typography>

      <Typography variant="body1" className="delivery-text">
        {t('expertiseInfo')}
      </Typography>
      <Typography variant="body1" className="delivery-text">
        {t('expertiseCost')}
      </Typography>

      <Typography variant="body1" className="delivery-text">
        {t('contactInfo')}
      </Typography>
    </Box>
  );
};

export default Delivery;
