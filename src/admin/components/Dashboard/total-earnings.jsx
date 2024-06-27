// src/admin/components/Dashboard/total-earnings.jsx
import React, { useState } from 'react';
import { Card, CardContent, IconButton, Menu, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DownloadIcon from '@mui/icons-material/Download';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import ArchiveIcon from '@mui/icons-material/Archive';
import './total-earnings.css';

function TotalEarnings() {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <Card className="total-earnings-card">
      <CardContent className="total-earnings-content">
        <div className="total-earnings-header">
          <Typography variant="h5" component="div">
            $500.00
          </Typography>
          <IconButton
            className="total-earnings-menu"
            aria-label="settings"
            aria-controls="menu"
            aria-haspopup="true"
            onClick={handleMenuOpen}
          >
            <MoreVertIcon className="more-vert-icon" />
          </IconButton>
          <Menu
            id="menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleMenuClose}
            PaperProps={{
              style: {
                width: '200px',
              },
            }}
          >
            <MenuItem onClick={handleMenuClose}>
              <DownloadIcon className="menu-item-icon" />
              Import Card
            </MenuItem>
            <MenuItem onClick={handleMenuClose}>
              <ContentCopyIcon className="menu-item-icon" />
              Copy Data
            </MenuItem>
            <MenuItem onClick={handleMenuClose}>
              <PictureAsPdfIcon className="menu-item-icon" />
              Export
            </MenuItem>
            <MenuItem onClick={handleMenuClose}>
              <ArchiveIcon className="menu-item-icon" />
              Archive File
            </MenuItem>
          </Menu>
        </div>
        <Typography variant="subtitle1" color="inherit">
          Total Earning
        </Typography>
      </CardContent>
    </Card>
  );
}

export default TotalEarnings;
