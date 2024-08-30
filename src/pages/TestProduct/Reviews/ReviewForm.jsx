import React, { useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';

const ReviewForm = ({ productId, onSubmit }) => {
    const [open, setOpen] = useState(false);
    const [newReview, setNewReview] = useState({
        text: '',
        rating: "5", // Рейтинг по умолчанию
        isApproved: true, // Автоматически устанавливаем отзыв как одобренный
    });

    const handleChange = (e) => {
        setNewReview({
            ...newReview,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = () => {
        const reviewToSubmit = {
            ...newReview,
            productId: productId, // Включаем productId в данные для отправки
        };

        console.log("Отправляемый отзыв:", reviewToSubmit); // Логирование отправляемых данных
        onSubmit(reviewToSubmit);
        setOpen(false);
        setNewReview({ text: '', rating: "5", isApproved: true }); // Сброс формы после отправки
    };

    return (
        <>
            <Button variant="contained" color="primary" onClick={() => setOpen(true)} style={{ marginTop: '20px' }}>
                Оставить отзыв
            </Button>
            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Оставить отзыв</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        name="text"
                        label="Отзыв о товаре"
                        type="text"
                        fullWidth
                        multiline
                        rows={4}
                        value={newReview.text}
                        onChange={handleChange}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)} color="primary">
                        Отмена
                    </Button>
                    <Button onClick={handleSubmit} color="primary">
                        Отправить
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default ReviewForm;
