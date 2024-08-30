import React, { useEffect, useState } from 'react';
import { getUsers } from '../../../../../Api/UserApi'; // Импорт API функции
import UserCard from './userCard'; // Импорт компонента UserCard
import Header from './headerU'; // Импорт компонента Header
import { Container } from '@mui/material';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getUsers();
        setUsers(response.data);
        setLoading(false);
      } catch (error) {
        setError('Ошибка при получении пользователей');
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <Container>
      <Header />
      {users.map(user => (
        <UserCard key={user.userProfileId} user={user} />
      ))}
    </Container>
  );
}

export default UserList;
