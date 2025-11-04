import React from 'react';
import { Box, IconButton } from '@mui/material';
import { Add, Print, FilterList, FileCopy } from '@mui/icons-material';
import { styled } from '@mui/system';

const Actions = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '16px',
});

const ActionButton = styled(IconButton)({
  margin: '8px',
});

const ProductTableToolbar = ({ onAddProduct }) => {
  return (
    <Actions>
      {/* <Box>
        <ActionButton>
          <FileCopy />
        </ActionButton>
        <ActionButton>
          <Print />
        </ActionButton>
        <ActionButton>
          <FilterList />
        </ActionButton>
      </Box> */}
      <ActionButton color="primary" onClick={onAddProduct} sx={{ color: 'black' }}>
        <Add />
      </ActionButton>
    </Actions>
  );
};

export default ProductTableToolbar;
