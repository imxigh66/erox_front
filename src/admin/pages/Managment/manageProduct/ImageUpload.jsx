import React, { useState } from 'react';
import { Drawer, Box, Typography, Button } from '@mui/material';
import axios from 'axios'; // Убедитесь, что axios установлен

const ImageUploadDrawer = ({ open, onClose, productId }) => {
  const [selectedFiles, setSelectedFiles] = useState([]); // Состояние для файлов
  const [uploading, setUploading] = useState(false); // Состояние загрузки

  // Обработчик выбора файлов
  const handleFileChange = (event) => {
    const newFiles = Array.from(event.target.files);
    setSelectedFiles((prevFiles) => prevFiles.concat(newFiles)); // Добавляем новые файлы к существующим
  };

  // Обработчик загрузки файлов
  const handleUpload = async () => {
    if (!productId) {
      alert('Ошибка: отсутствует идентификатор продукта!');
      return;
    }

    setUploading(true); // Включаем состояние загрузки

    const formData = new FormData();
    selectedFiles.forEach((file) => {
      formData.append('files', file);
    });
    formData.append('productId', productId); // Добавляем productId в запрос

    try {
      const response = await axios.post('/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const fileUrls = response.data.urls; // Получаем массив URL
      console.log('Загруженные файлы:', fileUrls);

      alert('Изображения успешно загружены!');
      setSelectedFiles([]); // Очищаем файлы после загрузки
    } catch (error) {
      console.error('Ошибка при загрузке:', error);
      alert('Произошла ошибка при загрузке файлов.');
    } finally {
      setUploading(false); // Выключаем состояние загрузки
    }
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 400, padding: '16px' }}>
        <Typography variant="h6" gutterBottom>
          Загрузить изображения
        </Typography>
        <input
          type="file"
          accept="image/*"
          multiple // Позволяем выбирать несколько файлов
          onChange={handleFileChange}
          style={{ marginBottom: '10px' }}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handleUpload}
          disabled={selectedFiles.length === 0 || uploading}
        >
          {uploading ? 'Загрузка...' : 'Загрузить изображения'}
        </Button>
      </Box>
    </Drawer>
  );
};

export default ImageUploadDrawer;
