import React, { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  Button,
} from '@mui/material';
import { UploadProductImages } from '../../../../../Api/productApi'; // Убедитесь, что путь правильный

const ImageUploadDrawer = ({ open, onClose, productId }) => {
  const [selectedFiles, setSelectedFiles] = useState([]); // Состояние для нескольких файлов
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (event) => {
    const newFiles = Array.from(event.target.files);
    setSelectedFiles((prevFiles) => prevFiles.concat(newFiles)); // Объединяем старые и новые файлы
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;

    setUploading(true);

    const formData = new FormData();
    selectedFiles.forEach((file) => {
      formData.append('files', file); // Добавляем все файлы в formData
    });

    try {
      await UploadProductImages(productId, formData);
      alert('Изображения успешно загружены!');
    } catch (error) {
      console.error('Ошибка при загрузке изображений:', error);
      alert('Ошибка при загрузке изображений.');
    } finally {
      setUploading(false);
      setSelectedFiles([]); // Очищаем выбранные файлы после успешной загрузки
      onClose(); // Закрываем Drawer после загрузки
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
