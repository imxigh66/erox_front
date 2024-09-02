import React, { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  Button,
  IconButton,
} from '@mui/material';
import { UploadProductImages } from '../../../../../Api/productApi'; // Убедитесь, что путь правильный

const ImageUploadDrawer = ({ open, onClose, productId }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    
    setUploading(true);

    const formData = new FormData();
    formData.append('files', selectedFile);

    try {
      await UploadProductImages(productId, formData);
      alert('Изображение успешно загружено!');
    } catch (error) {
      console.error('Ошибка при загрузке изображения:', error);
      alert('Ошибка при загрузке изображения.');
    } finally {
      setUploading(false);
      setSelectedFile(null);
      onClose(); // Закрываем Drawer после загрузки
    }
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 400, padding: '16px' }}>
        <Typography variant="h6" gutterBottom>
          Загрузить изображение
        </Typography>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ marginBottom: '10px' }}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handleUpload}
          disabled={!selectedFile || uploading}
        >
          {uploading ? 'Загрузка...' : 'Загрузить изображение'}
        </Button>
      </Box>
    </Drawer>
  );
};

export default ImageUploadDrawer;
