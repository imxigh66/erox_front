import React, { useEffect, useState } from 'react';
import { Box, Table, TableBody, TableCell, TableHead, TableRow, Typography, Paper } from '@mui/material';
import { GetCurrentOrder } from '../../../Api/orderApi';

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
      <Typography variant="h6" gutterBottom>Billing History</Typography>
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order No.</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Payment Method</TableCell>
              <TableCell>Shipping Method</TableCell>
              <TableCell>Address</TableCell>
              <TableCell>Order Details</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.orderId}>
                <TableCell>{order.orderId}</TableCell>
                <TableCell>{new Date(order.createdDate).toLocaleString()}</TableCell>
                <TableCell>${order.sum}</TableCell>
                <TableCell>{order.status === 1 ? 'Awaiting' : 'Paid'}</TableCell>
                <TableCell>{order.paymentMethod}</TableCell>
                <TableCell>{order.shippingMethod}</TableCell>
                <TableCell>{order.address}</TableCell>
                <TableCell>
                  {order.items.map((item) => (
                    <Box key={item.orderItemId}>
                      <Typography variant="body2">Product ID: {item.productId}</Typography>
                      <Typography variant="body2">Size ID: {item.sizeId}</Typography>
                      <Typography variant="body2">Color: {item.color}</Typography>
                      <Typography variant="body2">Quantity: {item.quantity}</Typography>
                    </Box>
                  ))}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default BillingHistory;
