import React, { useEffect, useState } from 'react';
import { GetAllOrders, UpdateOrder } from '../../../../../Api/orderApi';
import { getUserById } from '../../../../../Api/UserApi';
import { getProductbyFilter } from '../../../../../Api/productApi';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Drawer, TextField, Grid } from '@mui/material';

const OrdersTable = () => {
  const [orders, setOrders] = useState([]);
  const [userCache, setUserCache] = useState({});
  const [productCache, setProductCache] = useState({});
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState({
    status: '', // Initialize all fields that are used
    paymentMethod: '',
    shippingMethod: '',
    sum: '',
    address: '',
    items: []
  });

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await GetAllOrders();
        const orders = response.data;

        // Sort orders by creation date, newest first
        orders.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));

        // Load user and product data
        const userIds = [...new Set(orders.map(order => order.userId))];
        const userPromises = userIds.map(id => getUserById(id));
        const users = await Promise.all(userPromises);
        const usersMap = users.reduce((acc, user) => ({ ...acc, [user.data.userId]: user.data }), {});

        const productIds = [...new Set(orders.flatMap(order => order.items.map(item => item.productId)))];
        const productPromises = productIds.map(id => getProductbyFilter(`?productId=${id}`));
        const products = await Promise.all(productPromises);
        const productsMap = products.reduce((acc, product) => ({ ...acc, [product.data[0].productId]: product.data[0] }), {});

        setUserCache(usersMap);
        setProductCache(productsMap);
        setOrders(orders);
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    };

    fetchOrders();
  }, []);

  const handleOpenDrawer = (order) => {
    setCurrentOrder(order);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setCurrentOrder({
      status: '',
      paymentMethod: '',
      shippingMethod: '',
      sum: '',
      address: '',
      items: []
    });
  };

  const handleOrderChange = (field, value) => {
    setCurrentOrder({
      ...currentOrder,
      [field]: field === 'status' || field === 'paymentMethod' || field === 'shippingMethod' || field === 'sum' 
        ? value 
        : value,
    });
  };

  const handleUpdateOrder = async () => {
    try {
      // Prepare the data for update
      const orderUpdateData = {
        items: currentOrder.items.map(item => ({
          orderItemId: item.orderItemId.replace(/"/g, ''), // Remove unnecessary quotes
          productId: item.productId,
          sizeId: item.sizeId,
          color: item.color,
          quantity: item.quantity,
        })),
        status: currentOrder.status,
        sum: parseFloat(currentOrder.sum),
        paymentMethod: currentOrder.paymentMethod,
        shippingMethod: currentOrder.shippingMethod,
        address: currentOrder.address,
      };

      console.log('Sending Data:', orderUpdateData);

      // Send the update request
      await UpdateOrder(currentOrder.orderId, orderUpdateData);

      alert('Order updated successfully!');
      handleCloseDrawer();
      const response = await GetAllOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error updating order:', error);
      alert('Failed to update order.');
    }
  };

  return (
    <div>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>User Info</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Payment Method</TableCell>
              <TableCell>Shipping Method</TableCell>
              <TableCell>Sum</TableCell>
              <TableCell>Address</TableCell>
              <TableCell>Created Date</TableCell>
              <TableCell>Last Modified</TableCell>
              <TableCell>Items</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map(order => (
              <TableRow key={order.orderId}>
                <TableCell>{order.orderId}</TableCell>
                <TableCell>
                  {userCache[order.userId] ? (
                    <div>
                      <p>{userCache[order.userId]?.basicinfo.firstname} {userCache[order.userId]?.basicinfo.lastname}</p>
                      <p>{userCache[order.userId]?.basicinfo.emailAddress}</p>
                      <p>{userCache[order.userId]?.basicinfo.phone}</p>
                    </div>
                  ) : 'Loading...'}
                </TableCell>
                <TableCell>{order.status}</TableCell>
                <TableCell>{order.paymentMethod}</TableCell>
                <TableCell>{order.shippingMethod}</TableCell>
                <TableCell>{order.sum}</TableCell>
                <TableCell>{order.address}</TableCell>
                <TableCell>{new Date(order.createdDate).toLocaleDateString()}</TableCell>
                <TableCell>{new Date(order.lastModified).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Order Item ID</TableCell>
                        <TableCell>Product Info</TableCell>
                        <TableCell>Size ID</TableCell>
                        <TableCell>Color</TableCell>
                        <TableCell>Quantity</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {order.items.map(item => (
                        <TableRow key={item.orderItemId}>
                          <TableCell>{item.orderItemId}</TableCell>
                          <TableCell>
                            {productCache[item.productId] ? (
                              <div>
                                <p>Name: {productCache[item.productId]?.name}</p>
                                <p>Price: {productCache[item.productId]?.price}</p>
                                <p>Discount: {productCache[item.productId]?.discountPrice}</p>
                                <p>Code: {productCache[item.productId]?.code}</p>
                                <img src={productCache[item.productId]?.image} alt="Product" style={{ width: '50px', height: '50px' }} />
                              </div>
                            ) : 'Loading...'}
                          </TableCell>
                          <TableCell>{item.sizeId}</TableCell>
                          <TableCell>{item.color}</TableCell>
                          <TableCell>{item.quantity}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableCell>
                <TableCell>
                  <Button variant="contained" color="primary" onClick={() => handleOpenDrawer(order)}>
                    Update
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Drawer anchor="right" open={isDrawerOpen} onClose={handleCloseDrawer}>
        <div style={{ width: '400px', padding: '20px' }}>
          <h3>Edit Order</h3>
          {currentOrder && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Status"
                  fullWidth
                  value={currentOrder.status !== undefined ? currentOrder.status : ''}
                  onChange={(e) => handleOrderChange('status', e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Payment Method"
                  fullWidth
                  value={currentOrder.paymentMethod !== undefined ? currentOrder.paymentMethod : ''}
                  onChange={(e) => handleOrderChange('paymentMethod', e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Shipping Method"
                  fullWidth
                  value={currentOrder.shippingMethod !== undefined ? currentOrder.shippingMethod : ''}
                  onChange={(e) => handleOrderChange('shippingMethod', e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Sum"
                  fullWidth
                  value={currentOrder.sum !== undefined ? currentOrder.sum : ''}
                  onChange={(e) => handleOrderChange('sum', e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Address"
                  fullWidth
                  value={currentOrder.address !== undefined ? currentOrder.address : ''}
                  onChange={(e) => handleOrderChange('address', e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <Button variant="contained" color="primary" onClick={handleUpdateOrder}>
                  Save Changes
                </Button>
              </Grid>
            </Grid>
          )}
        </div>
      </Drawer>
    </div>
  );
};

export default OrdersTable;
