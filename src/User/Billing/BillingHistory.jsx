import React, { useEffect, useState } from 'react';
import { Box, Table, TableBody, TableCell, TableHead, TableRow, Typography, Paper } from '@mui/material';
import { GetCurrentOrder } from '../../../Api/orderApi';
import './billingHistory.css'; // Для кастомных стилей кнопок

// Маппинг значений перечислений на текстовые значения
const statusEnum = {
  0: 'Created',
  1: 'Processing',
  2: 'Delivered',
  3: 'Cancelled'
};

const paymentMethodEnum = {
  0: 'Card',
  1: 'Cash'
};

const shippingMethodEnum = {
  0: 'Courier Delivery',
  1: 'Pickup'
};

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
                  {/* Изменение отображения ID заказа */}
                  <TableCell>
                    <p><b>ORD-{order.orderId.slice(0, 5)}</b></p>
                  </TableCell>
                  <TableCell>{new Date(order.createdDate).toLocaleString()}</TableCell>
                  <TableCell>${order.sum}</TableCell>
                  {/* Используем маппинг для отображения текстовых значений */}
                  <TableCell>{statusEnum[order.status]}</TableCell>
                  <TableCell>{paymentMethodEnum[order.paymenentMethod]}</TableCell>
                  <TableCell>{shippingMethodEnum[order.shippingMethod]}</TableCell>
                  <TableCell>{order.address}</TableCell>
                  <TableCell>
                    {order.items.map((item) => (
                      <Box key={item.orderItemId} sx={{ marginBottom: '10px' }}>
                        <Typography variant="body2"><strong>Товар:</strong> {item.names[0]?.title || 'Без названия'}</Typography>
                        <Typography variant="body2"><strong>Код товара:</strong> {item.code}</Typography>
                        <Typography variant="body2"><strong>Цена:</strong> {item.price} MDL.</Typography>
                        <Typography variant="body2"><strong>Размер:</strong> {item.size.size}</Typography>
                        <Typography variant="body2"><strong>Количество:</strong> {item.quantity}</Typography>
                       
                        <Box sx={{ display: 'flex', gap: 2 }}>
                        
                        {item.images && item.images.length > 0 && (
                          <Box sx={{ display: 'flex', gap: 2 }}>
                            <img 
                              src={`http://localhost:999/${item.images[0]}`} 
                              alt="Product" 
                              width="80" 
                            />
                          </Box>
                        )}
                        </Box>
                      </Box>
                    ))}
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
