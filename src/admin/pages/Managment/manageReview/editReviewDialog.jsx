import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  Button,
  Typography,
  IconButton,
  Box,
} from '@mui/material';
import { Star, StarBorder } from '@mui/icons-material';

const EditReviewDialog = ({ open, onClose, review, onSave }) => {
  const [editedReview, setEditedReview] = React.useState(review);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedReview({ ...editedReview, [name]: value });
  };

  const handleRatingChange = (index) => {
    setEditedReview({ ...editedReview, rating: index + 1 });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Edit Review</DialogTitle>
      <DialogContent>
        <TextField
          label="Product"
          value={editedReview.productName}
          name="productName"
          fullWidth
          margin="normal"
          InputProps={{ readOnly: true }}
        />
        <TextField
          label="Author"
          value={editedReview.author}
          name="author"
          fullWidth
          margin="normal"
          InputProps={{ readOnly: true }}
        />
        <TextField
          label="Text of review"
          value={editedReview.review}
          name="review"
          fullWidth
          multiline
          rows={4}
          margin="normal"
          onChange={handleChange}
        />
        <Typography variant="body1">Rating</Typography>
        <Box display="flex" alignItems="center" mb={2}>
          {Array.from({ length: 5 }, (_, i) => (
            <IconButton key={i} onClick={() => handleRatingChange(i)}>
              {i < editedReview.rating ? <Star /> : <StarBorder />}
            </IconButton>
          ))}
        </Box>
        <Typography variant="body1">Status</Typography>
        <Select
          value={editedReview.status}
          name="status"
          fullWidth
          margin="normal"
          onChange={handleChange}
        >
          <MenuItem value="Complete">Complete</MenuItem>
          <MenuItem value="Processing">Processing</MenuItem>
          <MenuItem value="Confirm">Confirm</MenuItem>
        </Select>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => onSave(editedReview)} variant="contained" color="primary">
          Save
        </Button>
        <Button onClick={onClose} variant="outlined" color="secondary">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditReviewDialog;
