import React, { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  TablePagination,
} from '@mui/material';
import { Visibility, Edit } from '@mui/icons-material';

import { getReview,deleteReview } from '../../../../../Api/reviewApi'; // Ваш API для отзывов и пользователей
import { getUserById } from '../../../../../Api/UserApi';
import { Delete } from '@mui/icons-material'; // Импортируем иконку для удаления



const columns = [
  { id: 'productName', label: 'Product Name' },
  { id: 'productCode', label: 'Product Code' },
  { id: 'author', label: 'Author' },
  { id: 'review', label: 'Review' },

  { id: 'date', label: 'Date' },
 
  { id: 'action', label: 'Action' },
];

// Функция для получения отзывов с информацией о пользователе и продукте
const fetchReviewsWithUserInfo = async () => {
  try {
    const reviewResponse = await getReview(); // Получаем отзывы с сервера
    const reviews = reviewResponse.data;

    const reviewsWithUserDetails = await Promise.all(
      reviews.map(async (review) => {
        try {
          const userResponse = await getUserById(review.userId);
          const user = userResponse.data;
    
          // Корректируем доступ к данным пользователя, чтобы учитывать структуру объекта basicinfo
          return {
            ...review,
            user: {
              name: `${user.basicinfo?.firstname || 'Имя не указано'} ${user.basicinfo?.lastname || ''}`,
              email: user.basicinfo?.emailAddress || 'Email не указан',
              phoneNumber: user.basicinfo?.phone || 'Телефон не указан',
            },
            product: {
              name: review.names.length ? review.names[0].title : 'Unknown',
              code: review.code || 'No Code',
              
            },
          };
        } catch (error) {
          console.error(`Error fetching user for review ${review.reviewId}:`, error);
          return {
            ...review,
            user: {
              name: 'Имя не указано',
              email: 'Email не указан',
              phoneNumber: 'Телефон не указан',
            },
            product: {
              name: review.names.length ? review.names[0].title : 'Unknown',
              code: review.code || 'No Code',
              productId:review.productId
            },
          };
        }
      })
    );
    

    return reviewsWithUserDetails;
  } catch (error) {
    console.error('Error fetching reviews:', error);
  }
};

const ReviewTable = ({ search }) => {
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [page, setPage] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [selectedReview, setSelectedReview] = useState(null);

  useEffect(() => {
    const fetchReviews = async () => {
      const fetchedReviews = await fetchReviewsWithUserInfo();
      setReviews(fetchedReviews);
    };

    fetchReviews();
  }, []);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };


  const handleCloseDialog = () => {
    setSelectedReview(null);
  };

  const handleSave = (editedReview) => {
    console.log('Edited Review:', editedReview);
    handleCloseDialog();
  };

  const filteredRows = reviews.filter((row) => {
    // Проверяем, что объект row и необходимые поля определены
    if (row && row.product && row.product.name && search) {
      // Дополнительная проверка, чтобы product.name был строкой перед вызовом toLowerCase
      return typeof row.product.name === 'string' && row.product.name.toLowerCase().includes(search.toLowerCase());
    }
  
    // Если поисковая строка отсутствует, возвращаем строки с определённым именем продукта
    return row && row.product && typeof row.product.name === 'string';
  });
  
  console.log(reviews);

  const handleDeleteClick = async (productId, reviewId) => {
    try {
      console.log('Удаление отзыва с productId:', productId, 'и reviewId:', reviewId); // Логируем productId и reviewId
      if (!productId || !reviewId) {
        console.error('Ошибка: productId или reviewId не определены');
        return;
      }
      await deleteReview(productId, reviewId);
      alert('Отзыв удалён');
    } catch (error) {
      console.error('Ошибка при удалении отзыва:', error);
    }
  };
  
  

  return (
    <>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.id}>{column.label}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
              <TableRow key={row.reviewId}
                 sx={{
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.04)', // Задаём более прозрачный цвет при наведении
    },
  }}
>
                <TableCell>{row.product.name}</TableCell>
                <TableCell>{row.product.code}</TableCell>
                <TableCell>
                  <p>{row.user.name}</p>
                  <p>{row.user.email}</p>
                  <p>{row.user.phoneNumber}</p>
                </TableCell>
                <TableCell>{row.text}</TableCell>
                
                <TableCell>{row.createdDate ? new Date(row.createdDate).toLocaleDateString() : 'Дата не указана'}</TableCell>

                
             
                 
                <TableCell>
    <IconButton onClick={() => handleDeleteClick(row.productId, row.reviewId)}>
      <Delete />
    </IconButton>
  </TableCell>
               
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={filteredRows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
      
    </>
  );
};

export default ReviewTable;
