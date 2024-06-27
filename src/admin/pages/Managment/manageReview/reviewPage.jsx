import React, { useState } from 'react';
import { Box, TextField, Typography, IconButton } from '@mui/material';
import { FilterList, Print, Add, CopyAll } from '@mui/icons-material';
import ReviewTable from './reviewTable'; // Импортируем компонент ReviewTable

const ReviewPage = () => {
  const [search, setSearch] = useState('');

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Product Review
      </Typography>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <TextField
          label="Search Product"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          fullWidth
        />
        <Box>
          <IconButton>
            <CopyAll />
          </IconButton>
          <IconButton>
            <Print />
          </IconButton>
          <IconButton>
            <FilterList />
          </IconButton>
          <IconButton sx={{ color: 'black' }}>
            <Add />
          </IconButton>
        </Box>
      </Box>
      <ReviewTable search={search} />
    </Box>
  );
};

export default ReviewPage;
