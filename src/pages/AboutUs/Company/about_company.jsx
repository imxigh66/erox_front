import React from 'react';
import { Typography, Box } from '@mui/material';
import { useTranslation } from 'react-i18next'; // Импортируем useTranslation
import './about_company.css'; // Подключаем стили

const AboutCompany = () => {
  const { t } = useTranslation(); // Инициализируем функцию перевода

  return (
    <Box className="about-company-container">
      <Typography variant="body1" paragraph className="about-company-text">
        {t('aboutCompany.paragraph1')}
      </Typography>
      <Typography variant="body1" paragraph className="about-company-text">
        {t('aboutCompany.paragraph2')}
      </Typography>
      <Typography variant="body1" paragraph className="about-company-text">
        {t('aboutCompany.paragraph3')}
      </Typography>
      <Typography variant="body1" paragraph className="about-company-text">
        {t('aboutCompany.paragraph4')}
      </Typography>
      <Typography variant="body1" paragraph className="about-company-text">
        {t('aboutCompany.paragraph5')}
      </Typography>
      <Typography variant="body1" paragraph className="about-company-text">
        {t('aboutCompany.paragraph6')}
      </Typography>
      <Typography variant="body1" paragraph className="about-company-text">
        {t('aboutCompany.paragraph7')}
      </Typography>
    </Box>
  );
};

export default AboutCompany;
