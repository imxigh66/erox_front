import React from 'react';
import { Box, Typography, Rating } from '@mui/material';

const ReviewList = ({ reviews }) => {
    return (
        <Box mt={5}>
            <Typography variant="h5" component="h2" style={{ color: 'black' }}>Отзывы</Typography>
            {reviews.length > 0 ? (
                reviews.map((review, index) => (
                    <Box key={index} mt={2} mb={2} p={2} style={{ backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
                        <Rating value={Number(review.rating)} readOnly /> {/* Преобразование строки в число */}
                        <Typography variant="body1" style={{ fontWeight: 'bold' }}>{review.lastName}</Typography>
                        <Typography variant="body2">{review.text}</Typography>
                    </Box>
                ))
            ) : (
                <Typography variant="body2" style={{ color: 'black' }}>Нет отзывов о продукте</Typography>
            )}
        </Box>
    );
};

export default ReviewList;
