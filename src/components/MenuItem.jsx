import { Card, Button } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';
import { toast } from 'react-toastify';

function MenuItem({ item }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <Card className="h-100">
      <Card.Img
        variant="top"
        src={item.image}
        alt={item.name}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
          <span className="badge bg-secondary">{item.category}</span>
        </div>
        <Card.Title>{item.name}</Card.Title>
        <Card.Text className="text-muted small flex-grow-1">
          {item.description}
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <h5 className="mb-0 text-primary">${item.price.toFixed(2)}</h5>
          <Button
            variant="primary"
            size="sm"
            onClick={handleAddToCart}
            disabled={!item.isAvailable}
          >
            {item.isAvailable ? (
              <>
                <i className="bi bi-cart-plus me-1"></i>
                Add to Cart
              </>
            ) : (
              'Unavailable'
            )}
          </Button>
        </div>
        <div className="mt-2">
          <small className="text-muted">
            <i className="bi bi-clock me-1"></i>
            {item.preparationTime} mins
          </small>
        </div>
      </Card.Body>
    </Card>
  );
}

export default MenuItem;
