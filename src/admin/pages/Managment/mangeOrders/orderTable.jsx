import React, { useEffect, useState } from 'react';
import { GetAllOrders, UpdateOrder } from '../../../../../Api/orderApi';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Drawer, Grid, IconButton, TextField, Select, MenuItem, Pagination } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility'; // Для иконки просмотра
import EditIcon from '@mui/icons-material/Edit'; // Для иконки редактирования

// Определяем соответствия для перечислений
const paymentMethodMap = {
  0: 'Card',
  1: 'Cash'
};

const shippingMethodMap = {
  0: 'Courier Delivery',
  1: 'Pickup'
};

const statusMap = {
  0: 'Created',
  1: 'Processing',
  2: 'Delivered',
  3: 'Cancelled'
};

const OrdersTable = () => {
  const [orders, setOrders] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false); // Флаг для режима редактирования
  const [currentOrder, setCurrentOrder] = useState(null);
  const [currentPage, setCurrentPage] = useState(1); // Текущая страница
  const [rowsPerPage] = useState(10); // Количество заказов на одной странице

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await GetAllOrders();
        const orders = response.data;
        console.log(orders);

        // Сортируем заказы по дате создания, от самого нового
        orders.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
        setOrders(orders);
      } catch (error) {
        console.error('Ошибка при загрузке заказов:', error);
      }
    };

    fetchOrders();
  }, []);

  const handleOpenDrawer = (order, editMode = false) => {
    setCurrentOrder(order);
    setIsEditMode(editMode); // Устанавливаем режим редактирования, если это необходимо
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setCurrentOrder(null);
    setIsEditMode(false); // Выключаем режим редактирования при закрытии
  };

  const handleInputChange = (field, value) => {
    setCurrentOrder({
      ...currentOrder,
      [field]: value
    });
  };

  const handleOrderUpdate = async () => {
    try {
      const updatedOrder = {
        items: currentOrder.items.map(item => ({
          orderItemId: item.orderItemId,
          productId: item.productId,
          sizeId: item.size.sizeId,
          quantity: item.quantity
        })),
        status: parseInt(currentOrder.status, 10),
        sum: parseFloat(currentOrder.sum),
        paymentMethod: currentOrder.paymentMethod, // Убедитесь, что это правильное поле
        shippingMethod: currentOrder.shippingMethod,
        address: currentOrder.address
      };
  
      // Отладочный вывод перед отправкой данных
      console.log('Updated Order:', updatedOrder);
  
      await UpdateOrder(currentOrder.orderId, updatedOrder);
  
      alert('Order updated successfully!');
      handleCloseDrawer();
      const response = await GetAllOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Ошибка при обновлении заказа:', error);
      alert('Не удалось обновить заказ.');
    }
  };

  // Логика для отображения заказов с учетом пагинации
  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
  };

  const indexOfLastOrder = currentPage * rowsPerPage;
  const indexOfFirstOrder = indexOfLastOrder - rowsPerPage;
  const currentOrders = orders.slice(indexOfFirstOrder, indexOfLastOrder); // Показываем только заказы на текущей странице

  return (
    <div>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order</TableCell>
              <TableCell>Payment Method</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {currentOrders.map((order) => (
              <TableRow key={order.orderId}>
                <TableCell>
                  <div>
                    <p><b>ORD-{order.orderId.slice(0, 5)}</b></p>
                    <p>{order.items.length} products • {order.sum} MDL</p>
                    <p>{new Date(order.createdDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                  <p>{order.paymenentMethod !== undefined ? paymentMethodMap[order.paymenentMethod] : 'Unknown'}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <img
                      src={order.user.avatar || 'https://via.placeholder.com/50'} // Placeholder для аватара
                      alt={order.user.firstName}
                      style={{ width: '50px', height: '50px', borderRadius: '50%' }}
                    />
                    <p>{order.user.firstName} {order.user.lastName}</p>
                    <p>{order.user.email}</p>
                    <p>{order.user.phoneNumber}</p> {/* Отображаем номер телефона */}
                  </div>
                </TableCell>
                <TableCell>
                  <span>{statusMap[order.status]}</span> {/* Отображаем соответствующее значение статуса */}
                </TableCell>
                <TableCell>
                  <IconButton onClick={() => handleOpenDrawer(order)}>
                    <VisibilityIcon />
                  </IconButton>
                  <IconButton onClick={() => handleOpenDrawer(order, true)}> {/* Кнопка для редактирования */}
                    <EditIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Добавляем компонент Pagination */}
      <Pagination
        count={Math.ceil(orders.length / rowsPerPage)} // Количество страниц
        page={currentPage}
        onChange={handlePageChange}
        color="primary"
        style={{ marginTop: '20px', display: 'flex', justifyContent: 'center' }}
      />

      {/* Drawer для показа/редактирования заказа */}
      <Drawer anchor="right" open={isDrawerOpen} onClose={handleCloseDrawer}>
        <div style={{ width: '400px', padding: '20px' }}>
          <h3>{isEditMode ? 'Edit Order' : 'Order Details'}</h3>
          {currentOrder && (
            <Grid container spacing={2}>
              {/* Поля только для просмотра */}
              {!isEditMode && (
                <>
                  <Grid item xs={12}>
                    <p><b>Order ID:</b> {currentOrder.orderId}</p>
                    <p><b>Status:</b> {statusMap[currentOrder.status]}</p>
                    <p><b>Sum:</b>  {currentOrder.sum} MDL</p>
                    <p><b>Address:</b> {currentOrder.address}</p>
                    <p><b>Payment Method:</b> {paymentMethodMap[currentOrder.paymenentMethod]}</p>
                    <p><b>Shipping Method:</b> {shippingMethodMap[currentOrder.shippingMethod]}</p>
                    <p><b>Customer Name:</b> {currentOrder.user.firstName} {currentOrder.user.lastName}</p>
                    <p><b>Email:</b> {currentOrder.user.email}</p>
                    <p><b>Phone:</b> {currentOrder.user.phoneNumber}</p>
                  </Grid>
                  <Grid item xs={12}>
                    <h4>Items</h4>
                    {currentOrder.items.map((item) => (
                      <div key={item.orderItemId} style={{ marginBottom: '15px' }}>
                        <p><b>Product Name:</b> {item.names[0]?.title || 'No Name'}</p>
                        <p><b>Price:</b> {item.price} MDL</p>
                        <p><b>DiscountPrice:</b> {item.discountPrice} MDL</p>
                        <p><b>Code:</b> {item.code}</p>
                        <p><b>Quantity:</b> {item.quantity}</p>
                        <p><b>Size:</b> {item.size.size}</p>
                        <img 
                          src={`http://localhost:999/${item.images[0]}`} 
                          alt="Product" 
                          style={{ width: '100px', height: '100px' }} 
                        />
                      </div>
                    ))}
                  </Grid>
                </>
              )}

              {/* Поля только для редактирования */}
              {isEditMode && (
                <>
                  <Grid item xs={12}>
                    <Select
                      label="Status"
                      fullWidth
                      value={currentOrder.status}
                      onChange={(e) => handleInputChange('status', e.target.value)}
                    >
                      {Object.keys(statusMap).map(key => (
                        <MenuItem key={key} value={key}>
                          {statusMap[key]}
                        </MenuItem>
                      ))}
                    </Select>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Sum"
                      fullWidth
                      value={currentOrder.sum}
                      onChange={(e) => handleInputChange('sum', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Address"
                      fullWidth
                      value={currentOrder.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button variant="contained" color="primary" onClick={handleOrderUpdate}>
                      Update Order
                    </Button>
                  </Grid>
                </>
              )}
            </Grid>
          )}
        </div>
      </Drawer>
    </div>
  );
};

export default OrdersTable;
