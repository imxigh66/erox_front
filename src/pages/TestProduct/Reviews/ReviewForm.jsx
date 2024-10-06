import React, { useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next'; // Import the useTranslation hook
import './ReviewForm.css';

const ReviewForm = ({ productId, onSubmit }) => {
    const { t } = useTranslation(); // Use the translation hook
    const [open, setOpen] = useState(false);
    const [newReview, setNewReview] = useState({
        title: '',
        text: '',
        rating: '5', // Default rating
        isApproved: true,
    });

    const handleChange = (e) => {
        setNewReview({
            ...newReview,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = () => {
        const reviewToSubmit = {
            ...newReview,
            productId: productId,
        };

        console.log('Review being submitted:', reviewToSubmit);
        onSubmit(reviewToSubmit);
        setOpen(false);
        setNewReview({ title: '', text: '', rating: '5', isApproved: true }); // Reset form after submission
    };

    return (
        <>
            <Button
                variant="contained"
                color="primary"
                onClick={() => setOpen(true)}
                style={{ backgroundColor: 'black', color: 'white', marginTop: '20px' }}
            >
                {t('addReview')}
            </Button>
            <Dialog open={open} onClose={() => setOpen(false)} className="review-dialog">
                <DialogTitle>{t('addReview')}</DialogTitle>
                <DialogContent>
                    <Typography variant="body1" color="textSecondary">
                        {t('onlyRegisteredCustomers')}
                    </Typography>
                    <TextField
                        margin="dense"
                        name="text"
                        label={t('reviewText')}
                        type="text"
                        fullWidth
                        multiline
                        rows={4}
                        required
                        value={newReview.text}
                        onChange={handleChange}
                        style={{ marginBottom: '20px' }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)} style={{ backgroundColor: 'black', color: 'white' }}>
                        {t('cancels')}
                    </Button>
                    <Button onClick={handleSubmit} style={{ backgroundColor: 'black', color: 'white' }}>
                        {t('submit')}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default ReviewForm;
