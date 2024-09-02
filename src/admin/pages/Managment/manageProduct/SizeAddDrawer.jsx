import React, { useState } from 'react';
import { Drawer, Box, Typography, TextField, Button } from '@mui/material';
import { PostSizes } from '../../../../../Api/productSizeApi';

const SizeAddDrawer = ({ open, onClose, productId }) => {
  const [sizes, setSizes] = useState('');

  const handleSubmit = async () => {
    try {
      const sizeArray = sizes.split(',').map(size => size.trim());
      console.log('Sending sizes:', sizeArray); // Отладочный вывод
      await PostSizes(productId, { size: sizeArray });
      onClose();
    } catch (error) {
      console.error('Failed to add sizes:', error);
    }
  };
  

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 400, padding: '16px' }}>
        <Typography variant="h6" gutterBottom>
          Add Sizes
        </Typography>
        <TextField
          label="Sizes (comma separated)"
          value={sizes}
          onChange={(e) => setSizes(e.target.value)}
          fullWidth
          variant="outlined"
          margin="normal"
        />
        <Box mt={2}>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Add Sizes
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
};

export default SizeAddDrawer;
