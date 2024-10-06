import React, { useEffect, useState } from 'react';
import { Box, Table, TableBody, TableCell, TableHead, TableRow, Typography, Paper, IconButton, useMediaQuery } from '@mui/material';
import { Visibility } from '@mui/icons-material';
import { GetCurrentOrder } from '../../../Api/orderApi';
import { useTranslation } from 'react-i18next'; // Импортируем хук для переводов
import './billingHistory.css'; // Для кастомных стилей кнопок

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
  const { t } = useTranslation(); // Используем хук для переводов
  const [orders, setOrders] = useState([]);
  const [openOrderId, setOpenOrderId] = useState(null); // Состояние для открытого заказа
  const isMobile = useMediaQuery('(max-width: 768px)'); // Определяем мобильное устройство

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

  const toggleOrderDetails = (orderId) => {
    if (openOrderId === orderId) {
      setOpenOrderId(null); // Закрыть заказ, если он уже открыт
    } else {
      setOpenOrderId(orderId); // Открыть заказ
    }
  };

  // Мобильная версия
  const renderMobileVersion = () => (
    <Box className="billing-history-mobile">
      <Typography variant="h6" gutterBottom>{t('orderHistory')}</Typography>
      <Paper>
        {orders.length === 0 ? (
          <Typography variant="body1" align="center" sx={{ padding: '20px' }}>
            {t('noOrders')}
          </Typography>
        ) : (
          <Box>
            {orders.map((order) => (
              <Box key={order.orderId} className="order-summary">
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2"><strong>ORD-{order.orderId.slice(0, 5)}</strong></Typography>
                  <Typography variant="body2">{new Date(order.createdDate).toLocaleString()}</Typography>
                  <IconButton onClick={() => toggleOrderDetails(order.orderId)}>
                    <Visibility style={{ color: 'black' }} />
                  </IconButton>
                </Box>
                
                {openOrderId === order.orderId && (
                  <Box className="order-details" sx={{ marginTop: 2 }}>
                    <Typography variant="body2"><strong>{t('totalAmount')}:</strong> ${order.sum}</Typography>
                    <Typography variant="body2"><strong>{t('status')}:</strong> {statusEnum[order.status]}</Typography>
                    <Typography variant="body2"><strong>{t('paymentMethod')}:</strong> {paymentMethodEnum[order.paymenentMethod]}</Typography>
                    <Typography variant="body2"><strong>{t('shippingMethod')}:</strong> {shippingMethodEnum[order.shippingMethod]}</Typography>
                    <Typography variant="body2"><strong>{t('addressOrder')}:</strong> {order.address}</Typography>
                    
                    {/* Список товаров */}
                    {order.items && order.items.length > 0 ? (
                      order.items.map((item) => (
                        <Box key={item.orderItemId} sx={{ marginBottom: '10px' }}>
                          <Typography variant="body2"><strong>{t('productOrder')}:</strong> {item.names[0]?.title || t('noItems')}</Typography>
                          <Typography variant="body2"><strong>{t('productCode')}:</strong> {item.code}</Typography>
                          <Typography variant="body2"><strong>{t('priceOrder')}:</strong> {item.price} MDL</Typography>
                          <Typography variant="body2"><strong>{t('sizeOrder')}:</strong> {item.size.size}</Typography>

                          <Box sx={{ display: 'flex', gap: 2 }}>
                            {item.images && item.images.length > 0 ? (
                              <Box sx={{ display: 'flex', gap: 2 }}>
                                <img 
                                  src={`http://localhost:999/${item.images[0]}`} 
                                  alt="Product" 
                                  width="80" 
                                />
                              </Box>
                            ) : (
                              <Typography variant="body2">{t('noImage')}</Typography>
                            )}
                          </Box>
                        </Box>
                      ))
                    ) : (
                      <Typography variant="body2">{t('noItems')}</Typography>
                    )}
                  </Box>
                )}
              </Box>
            ))}
          </Box>
        )}
      </Paper>
    </Box>
  );

  // Десктопная версия
  const renderDesktopVersion = () => (
    <Box>
      <Typography variant="h6" gutterBottom>{t('orderHistory')}</Typography>
      <Paper>
        {orders.length === 0 ? (
          <Typography variant="body1" align="center" sx={{ padding: '20px' }}>
            {t('noOrders')}
          </Typography>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>{t('orderNumber')}</TableCell>
                <TableCell>{t('date')}</TableCell>
                <TableCell>{t('totalAmount')}</TableCell>
                <TableCell>{t('status')}</TableCell>
                <TableCell>{t('paymentMethod')}</TableCell>
                <TableCell>{t('shippingMethod')}</TableCell>
                <TableCell>{t('addressOrder')}</TableCell>
                <TableCell>{t('orderDetails')}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.orderId}>
                  <TableCell>
                    <Typography variant="body2"><strong>ORD-{order.orderId.slice(0, 5)}</strong></Typography>
                  </TableCell>
                  <TableCell>{new Date(order.createdDate).toLocaleString()}</TableCell>
                  <TableCell>${order.sum}</TableCell>
                  <TableCell>{statusEnum[order.status]}</TableCell>
                  <TableCell>{paymentMethodEnum[order.paymenentMethod]}</TableCell>
                  <TableCell>{shippingMethodEnum[order.shippingMethod]}</TableCell>
                  <TableCell>{order.address}</TableCell>
                  <TableCell>
                    <IconButton onClick={() => toggleOrderDetails(order.orderId)}>
                      <Visibility style={{ color: 'black' }} />
                    </IconButton>
                    {openOrderId === order.orderId && (
                      <Box sx={{ marginTop: 2 }}>
                        {order.items && order.items.length > 0 ? (
                          order.items.map((item) => (
                            <Box key={item.orderItemId} sx={{ marginBottom: '10px' }}>
                              <Typography variant="body2"><strong>{t('productOrder')}:</strong> {item.names[0]?.title || t('noItems')}</Typography>
                              <Typography variant="body2"><strong>{t('productCode')}:</strong> {item.code}</Typography>
                              <Typography variant="body2"><strong>{t('priceOrder')}:</strong> {item.price} MDL</Typography>
                              <Typography variant="body2"><strong>{t('sizeOrder')}:</strong> {item.size.size}</Typography>

                              <Box sx={{ display: 'flex', gap: 2 }}>
                                {item.images && item.images.length > 0 ? (
                                  <Box sx={{ display: 'flex', gap: 2 }}>
                                    <img 
                                      src={`http://localhost:999/${item.images[0]}`} 
                                      alt="Product" 
                                      width="80" 
                                    />
                                  </Box>
                                ) : (
                                  <Typography variant="body2">{t('noImage')}</Typography>
                                )}
                              </Box>
                            </Box>
                          ))
                        ) : (
                          <Typography variant="body2">{t('noItems')}</Typography>
                        )}
                      </Box>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Box>
  );

  return (
    <>
      {isMobile ? renderMobileVersion() : renderDesktopVersion()}
    </>
  );
};

export default BillingHistory;
