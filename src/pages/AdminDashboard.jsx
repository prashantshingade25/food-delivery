import { useState, useEffect } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Badge,
  Button,
  Modal,
  Form,
  Alert,
} from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { io } from 'socket.io-client';
import Loader from '../components/Loader';

const API_URL = import.meta.env.VITE_API_URL || '/api';
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

function AdminDashboard() {
  const { user } = useSelector((state) => state.auth);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [stats, setStats] = useState({
    totalOrders: 0,
    received: 0,
    preparing: 0,
    delivery: 0,
    delivered: 0,
    totalRevenue: 0,
  });

  const orderStatuses = [
    'Order Received',
    'Preparing',
    'Out for Delivery',
    'Delivered',
  ];

  useEffect(() => {
    fetchOrders();

    // Socket.IO connection for real-time updates
    const socket = io(SOCKET_URL);

    socket.on('connect', () => {
      console.log('Admin connected to socket');
    });

    socket.on('orderCreated', (newOrder) => {
      toast.info('New order received!');
      fetchOrders();
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const response = await axios.get(`${API_URL}/orders`, config);
      const ordersData = response.data.data;
      setOrders(ordersData);

      // Calculate statistics
      const statsData = {
        totalOrders: ordersData.length,
        received: ordersData.filter((o) => o.status === 'Order Received').length,
        preparing: ordersData.filter((o) => o.status === 'Preparing').length,
        delivery: ordersData.filter((o) => o.status === 'Out for Delivery').length,
        delivered: ordersData.filter((o) => o.status === 'Delivered').length,
        totalRevenue: ordersData
          .filter((o) => o.status === 'Delivered')
          .reduce((sum, o) => sum + o.totalAmount, 0),
      };
      setStats(statsData);
    } catch (error) {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const handleShowModal = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedOrder(null);
    setNewStatus('');
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
      };

      await axios.put(
        `${API_URL}/orders/${selectedOrder._id}/status`,
        { status: newStatus },
        config
      );

      toast.success('Order status updated successfully!');
      handleCloseModal();
      fetchOrders();
    } catch (error) {
      toast.error('Failed to update order status');
    } finally {
      setLoading(false);
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Order Received':
        return 'primary';
      case 'Preparing':
        return 'warning';
      case 'Out for Delivery':
        return 'info';
      case 'Delivered':
        return 'success';
      case 'Cancelled':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  if (user?.role !== 'admin') {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Access Denied</Alert.Heading>
          <p>You need admin privileges to access this page.</p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container fluid className="py-4">
      <div className="mb-4">
        <h2>Admin Dashboard</h2>
        <p className="text-muted mb-0">Manage orders and monitor operations</p>
      </div>

      {/* Statistics Cards */}
      <Row className="mb-4">
        <Col md={2}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-bag-check fs-1 text-primary"></i>
              <h3 className="mb-0 mt-2">{stats.totalOrders}</h3>
              <small className="text-muted">Total Orders</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={2}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-receipt fs-1 text-info"></i>
              <h3 className="mb-0 mt-2">{stats.received}</h3>
              <small className="text-muted">New Orders</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={2}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-hourglass-split fs-1 text-warning"></i>
              <h3 className="mb-0 mt-2">{stats.preparing}</h3>
              <small className="text-muted">Preparing</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={2}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-truck fs-1 text-primary"></i>
              <h3 className="mb-0 mt-2">{stats.delivery}</h3>
              <small className="text-muted">In Delivery</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={2}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-check-circle fs-1 text-success"></i>
              <h3 className="mb-0 mt-2">{stats.delivered}</h3>
              <small className="text-muted">Delivered</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={2}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-cash-stack fs-1 text-success"></i>
              <h3 className="mb-0 mt-2">${stats.totalRevenue.toFixed(0)}</h3>
              <small className="text-muted">Revenue</small>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Quick Actions */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Body>
              <h5 className="mb-3">
                <i className="bi bi-lightning-charge me-2"></i>
                Quick Actions
              </h5>
              <Button
                as={Link}
                to="/admin/menu"
                variant="primary"
                className="me-2"
              >
                <i className="bi bi-list-ul me-2"></i>
                Manage Menu
              </Button>
              <Button variant="outline-primary" onClick={fetchOrders}>
                <i className="bi bi-arrow-clockwise me-2"></i>
                Refresh Orders
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Orders Table */}
      <Card>
        <Card.Header>
          <h5 className="mb-0">
            <i className="bi bi-list-check me-2"></i>
            Recent Orders
          </h5>
        </Card.Header>
        <Card.Body className="p-0">
          {loading ? (
            <Loader />
          ) : orders.length === 0 ? (
            <div className="text-center py-5">
              <i
                className="bi bi-inbox"
                style={{ fontSize: '64px', color: '#ccc' }}
              ></i>
              <h4 className="mt-3">No orders yet</h4>
              <p className="text-muted">Orders will appear here</p>
            </div>
          ) : (
            <Table responsive hover className="mb-0">
              <thead className="table-light">
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <strong>#{order._id.slice(-8)}</strong>
                    </td>
                    <td>
                      <div>
                        <strong>{order.user?.name || 'N/A'}</strong>
                        <br />
                        <small className="text-muted">
                          {order.user?.email || 'N/A'}
                        </small>
                      </div>
                    </td>
                    <td>
                      <Badge bg="secondary">{order.items.length} items</Badge>
                      <br />
                      <small className="text-muted">
                        {order.items[0]?.name}
                        {order.items.length > 1 && ` +${order.items.length - 1}`}
                      </small>
                    </td>
                    <td>
                      <strong>${order.totalAmount.toFixed(2)}</strong>
                    </td>
                    <td>
                      <small>
                        {new Date(order.createdAt).toLocaleDateString()}
                        <br />
                        {new Date(order.createdAt).toLocaleTimeString()}
                      </small>
                    </td>
                    <td>
                      <Badge bg={getStatusVariant(order.status)}>
                        {order.status}
                      </Badge>
                    </td>
                    <td>
                      <Button
                        variant="outline-primary"
                        size="sm"
                        className="me-2"
                        onClick={() => handleShowModal(order)}
                        disabled={order.status === 'Delivered' || order.status === 'Cancelled'}
                      >
                        <i className="bi bi-pencil"></i> Update
                      </Button>
                      <Button
                        as={Link}
                        to={`/orders/${order._id}`}
                        variant="outline-secondary"
                        size="sm"
                      >
                        <i className="bi bi-eye"></i> View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      {/* Update Status Modal */}
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Update Order Status</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleUpdateStatus}>
          <Modal.Body>
            {selectedOrder && (
              <>
                <div className="mb-3">
                  <strong>Order ID:</strong> #{selectedOrder._id.slice(-8)}
                  <br />
                  <strong>Customer:</strong> {selectedOrder.user?.name}
                  <br />
                  <strong>Current Status:</strong>{' '}
                  <Badge bg={getStatusVariant(selectedOrder.status)}>
                    {selectedOrder.status}
                  </Badge>
                </div>

                <Form.Group>
                  <Form.Label>New Status *</Form.Label>
                  <Form.Select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    required
                  >
                    {orderStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </Form.Select>
                  <Form.Text className="text-muted">
                    This will notify the customer in real-time
                  </Form.Text>
                </Form.Group>
              </>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  ></span>
                  Updating...
                </>
              ) : (
                'Update Status'
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
}

export default AdminDashboard;
