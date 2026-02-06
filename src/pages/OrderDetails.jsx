import { useEffect } from 'react';
import { Container, Row, Col, Card, Badge, ListGroup, Button, ProgressBar } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getOrderById, cancelOrder, updateOrderStatus } from '../store/slices/orderSlice';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentOrder, isLoading } = useSelector((state) => state.order);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getOrderById(id));

    // Socket.IO connection for real-time updates
    const socket = io(SOCKET_URL);

    socket.on('connect', () => {
      console.log('Connected to socket');
      socket.emit('joinOrder', id);
    });

    socket.on('orderStatusUpdate', (data) => {
      if (data.orderId === id) {
        dispatch(updateOrderStatus({ orderId: id, status: data.status }));
        toast.info(`Order status updated to: ${data.status}`);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [id, dispatch]);

  const handleCancelOrder = async () => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await dispatch(cancelOrder(id)).unwrap();
        toast.success('Order cancelled successfully');
      } catch (error) {
        toast.error(error);
      }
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

  const getProgressPercentage = (status) => {
    switch (status) {
      case 'Order Received':
        return 25;
      case 'Preparing':
        return 50;
      case 'Out for Delivery':
        return 75;
      case 'Delivered':
        return 100;
      default:
        return 0;
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  if (!currentOrder) {
    return (
      <Container className="py-5 text-center">
        <h3>Order not found</h3>
        <Button onClick={() => navigate('/orders')} className="mt-3">
          Back to Orders
        </Button>
      </Container>
    );
  }

  const canCancel =
    currentOrder.status !== 'Out for Delivery' &&
    currentOrder.status !== 'Delivered' &&
    currentOrder.status !== 'Cancelled';

  return (
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Order Details</h2>
        <Badge bg={getStatusVariant(currentOrder.status)} className="fs-6">
          {currentOrder.status}
        </Badge>
      </div>

      {currentOrder.status !== 'Cancelled' && currentOrder.status !== 'Delivered' && (
        <Card className="mb-4">
          <Card.Body>
            <h6 className="mb-3">Order Progress</h6>
            <ProgressBar
              now={getProgressPercentage(currentOrder.status)}
              variant={getStatusVariant(currentOrder.status)}
              label={`${getProgressPercentage(currentOrder.status)}%`}
            />
            <div className="d-flex justify-content-between mt-2 small text-muted">
              <span>Order Received</span>
              <span>Preparing</span>
              <span>Out for Delivery</span>
              <span>Delivered</span>
            </div>
          </Card.Body>
        </Card>
      )}

      <Row>
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Order Items</h5>
            </Card.Header>
            <ListGroup variant="flush">
              {currentOrder.items.map((item, index) => (
                <ListGroup.Item key={index}>
                  <Row className="align-items-center">
                    <Col xs={2}>
                      <img
                        src={item.menuItem?.image || 'placeholder.jpg'}
                        alt={item.name}
                        className="img-fluid rounded"
                      />
                    </Col>
                    <Col xs={6}>
                      <h6 className="mb-0">{item.name}</h6>
                      <small className="text-muted">Quantity: {item.quantity}</small>
                    </Col>
                    <Col xs={4} className="text-end">
                      <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>

          <Card>
            <Card.Header>
              <h5 className="mb-0">Delivery Details</h5>
            </Card.Header>
            <Card.Body>
              <p className="mb-2">
                <strong>Name:</strong> {currentOrder.deliveryDetails.name}
              </p>
              <p className="mb-2">
                <strong>Phone:</strong> {currentOrder.deliveryDetails.phone}
              </p>
              <p className="mb-2">
                <strong>Address:</strong> {currentOrder.deliveryDetails.address.street},{' '}
                {currentOrder.deliveryDetails.address.city},{' '}
                {currentOrder.deliveryDetails.address.state} {currentOrder.deliveryDetails.address.zipCode}
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="mb-3">
            <Card.Header>
              <h5 className="mb-0">Order Summary</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between mb-2">
                <span>Order ID:</span>
                <span className="text-muted">#{currentOrder._id.slice(-8)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Order Date:</span>
                <span className="text-muted">
                  {new Date(currentOrder.createdAt).toLocaleString()}
                </span>
              </div>
              {currentOrder.estimatedDeliveryTime && (
                <div className="d-flex justify-content-between mb-3">
                  <span>Estimated Delivery:</span>
                  <span className="text-muted">
                    {new Date(currentOrder.estimatedDeliveryTime).toLocaleTimeString()}
                  </span>
                </div>
              )}
              <hr />
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>${currentOrder.totalAmount.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Delivery Fee:</span>
                <span>$5.00</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <strong>Total:</strong>
                <strong>${(currentOrder.totalAmount + 5).toFixed(2)}</strong>
              </div>
            </Card.Body>
          </Card>

          {canCancel && (
            <Button
              variant="danger"
              className="w-100"
              onClick={handleCancelOrder}
            >
              Cancel Order
            </Button>
          )}

          <Button
            variant="outline-primary"
            className="w-100 mt-2"
            onClick={() => navigate('/orders')}
          >
            Back to Orders
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

export default OrderDetails;
