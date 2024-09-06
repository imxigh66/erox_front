import React, { useEffect, useState } from 'react';
import { Box, Table, TableBody, TableCell, TableHead, TableRow, Typography, Paper, Button } from '@mui/material';
import { GetCurrentOrder } from '../../../Api/orderApi';
import './billingHistory.css'; // Для кастомных стилей кнопок

const BillingHistory = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await GetCurrentOrder();
        setOrders(response.data);
      } catch (error) {
        console.error('Ошибка при получении заказов:', error);
      }
    };

    fetchOrders();
  }, []);

  return (
    <Box>
      <Typography variant="h6" gutterBottom>История заказов</Typography>
      <Paper>
        {orders.length === 0 ? (
          <Typography variant="body1" align="center" sx={{ padding: '20px' }}>
            У вас пока нет заказов.
          </Typography>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Номер заказа</TableCell>
                <TableCell>Дата</TableCell>
                <TableCell>Сумма</TableCell>
                <TableCell>Статус</TableCell>
                <TableCell>Метод оплаты</TableCell>
                <TableCell>Метод доставки</TableCell>
                <TableCell>Адрес</TableCell>
                <TableCell>Детали заказа</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.orderId}>
                  <TableCell>{order.orderId}</TableCell>
                  <TableCell>{new Date(order.createdDate).toLocaleString()}</TableCell>
                  <TableCell>${order.sum}</TableCell>
                  <TableCell>{order.status === 1 ? 'Ожидает оплаты' : 'Оплачено'}</TableCell>
                  <TableCell>{order.paymentMethod}</TableCell>
                  <TableCell>{order.shippingMethod}</TableCell>
                  <TableCell>{order.address}</TableCell>
                  <TableCell>
                    {order.items.map((item) => (
                      <Box key={item.orderItemId} sx={{ marginBottom: '10px' }}>
                        <Typography variant="body2">Product ID: {item.productId}</Typography>
                        <Typography variant="body2">Size ID: {item.sizeId}</Typography>
                        <Typography variant="body2">Color: {item.color}</Typography>
                        <Typography variant="body2">Quantity: {item.quantity}</Typography>
                      </Box>
                    ))}
                    <Button variant="contained" color="primary" className="details-btn">
                      Детали
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Box>
  );
};

export default BillingHistory;
