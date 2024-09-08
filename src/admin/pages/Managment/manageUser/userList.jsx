import React, { useEffect, useState } from 'react';
import { getUsers } from '../../../../../Api/UserApi'; // Импорт API функции
import UserCard from './userCard'; // Импорт компонента UserCard
import Header from './headerU'; // Импорт компонента Header
import { Container, Grid, Pagination, Box } from '@mui/material'; // Импортируем необходимые компоненты

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1); // Текущая страница
  const [totalPages, setTotalPages] = useState(1); // Общее количество страниц
  const usersPerPage = 6; // Количество пользователей на странице

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getUsers();
        setUsers(response.data);
        setTotalPages(Math.ceil(response.data.length / usersPerPage)); // Рассчитываем количество страниц
        setLoading(false);
      } catch (error) {
        setError('Ошибка при получении пользователей');
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleChangePage = (event, value) => {
    setPage(value);
  };

  const paginatedUsers = users.slice((page - 1) * usersPerPage, page * usersPerPage); // Разбиваем пользователей на страницы

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <Container>
      <Header />
      <Grid container spacing={2}>
        {paginatedUsers.map(user => (
          <Grid item xs={12} key={user.userProfileId}> {/* Каждая карточка занимает 12 колонок, то есть всю ширину */}
            <UserCard user={user} />
          </Grid>
        ))}
      </Grid>
      <Box display="flex" justifyContent="center" marginTop={4}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={handleChangePage}
          color="primary"
          variant="outlined"
          shape="rounded"
        />
      </Box>
    </Container>
  );
}

export default UserList;
