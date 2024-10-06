import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next'; // Импортируем хук для переводов
import './garanty.css'; // Подключаем стили

const Garanty = () => {
  const { t } = useTranslation(); // Используем хук для переводов

  return (
    <Box className="garanty-container">
      <Typography variant="h4" className="garanty-title">
        {t('returnPolicyTitle')}
      </Typography>
      <Typography variant="body1" className="garanty-text">
        {t('returnPolicyText')}
      </Typography>
      <Typography variant="h6" className="garanty-subtitle">
        {t('returnConditions')}
      </Typography>
      <Typography variant="body1" className="garanty-text">
        1. {t('condition1')}
      </Typography>
      <Typography variant="body1" className="garanty-text">
        2. {t('condition2')}
      </Typography>
      <Typography variant="body1" className="garanty-text">
        3. {t('condition3')}
      </Typography>
      <Typography variant="body1" className="garanty-text">
        4. {t('condition4')}
      </Typography>
    </Box>
  );
};

export default Garanty;
