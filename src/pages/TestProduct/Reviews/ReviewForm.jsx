import React, { useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Typography, RadioGroup, FormControlLabel, Radio, Box } from '@mui/material';
import './ReviewForm.css';

const ReviewForm = ({ productId, onSubmit }) => {
    const [open, setOpen] = useState(false);
    const [newReview, setNewReview] = useState({
        title: '',
        text: '',
        rating: '5', // Рейтинг по умолчанию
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

        console.log("Отправляемый отзыв:", reviewToSubmit);
        onSubmit(reviewToSubmit);
        setOpen(false);
        setNewReview({ title: '', text: '', rating: '5', isApproved: true }); // Сброс формы после отправки
    };

    return (
        <>
            <Button variant="contained" color="primary" onClick={() => setOpen(true)} style={{ backgroundColor: 'black', color: 'white', marginTop: '20px' }}>
            Adauga o recenzie
            </Button>
            <Dialog open={open} onClose={() => setOpen(false)} className="review-dialog">
                <DialogTitle>Adauga o recenzie</DialogTitle>
                <DialogContent>
                    <Typography variant="body1" color="textSecondary">
                        Numai clienții înregistrați pot scrie recenzii
                    </Typography>
                   
                    <TextField
                        margin="dense"
                        name="text"
                        label="Text recenzie"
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
                        Отмена
                    </Button>
                    <Button onClick={handleSubmit} style={{ backgroundColor: 'black', color: 'white' }}>
                        Отправить
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default ReviewForm;
