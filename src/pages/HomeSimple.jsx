import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Home.css';

function HomeSimple() {
  return (
    <div className="home-page">
      <div className="animated-bg"></div>

      <div className="hero-section">
        <Container>
          <Row className="align-items-center min-vh-90">
            <Col lg={6} className="text-center text-lg-start">
              <h1 className="display-title hero-title animate-fade-up">
                Delicious Food
                <br />
                <span className="gradient-text">Delivered Fast</span>
              </h1>
              <p className="lead hero-subtitle animate-fade-up delay-1">
                Order from our wide selection of pizzas, burgers, pasta, and more.
                <br />
                Fresh ingredients, fast delivery, and amazing taste! 🍕✨
              </p>
              <div className="hero-buttons animate-fade-up delay-2">
                <Button as={Link} to="/menu" variant="primary" size="lg" className="me-3 pulse-button">
                  <i className="bi bi-bag-heart me-2"></i>
                  Order Now
                </Button>
                <Button as={Link} to="/menu" variant="outline-primary" size="lg">
                  View Menu
                </Button>
              </div>

              <Row className="mt-5 stats-row animate-fade-up delay-3">
                <Col xs={4}>
                  <div className="stat-item">
                    <h3 className="stat-number">500+</h3>
                    <p className="stat-label">Happy Customers</p>
                  </div>
                </Col>
                <Col xs={4}>
                  <div className="stat-item">
                    <h3 className="stat-number">50+</h3>
                    <p className="stat-label">Food Items</p>
                  </div>
                </Col>
                <Col xs={4}>
                  <div className="stat-item">
                    <h3 className="stat-number">30min</h3>
                    <p className="stat-label">Fast Delivery</p>
                  </div>
                </Col>
              </Row>
            </Col>

            <Col lg={6} className="mt-5 mt-lg-0">
              <div className="hero-image-wrapper animate-fade-right delay-1">
                <div className="image-glow"></div>
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600"
                  alt="Delicious Food"
                  className="hero-image"
                />
                <div className="floating-emoji emoji-1">🍕</div>
                <div className="floating-emoji emoji-2">🍔</div>
                <div className="floating-emoji emoji-3">🍰</div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <Container className="py-5">
        <div className="text-center mb-5">
          <h2 className="display-title section-title">Why Choose Us?</h2>
          <p className="section-subtitle">Experience the best food delivery service</p>
        </div>
        <Row className="g-4">
          <Col md={4}>
            <Card className="feature-card h-100 animate-on-scroll">
              <Card.Body className="text-center">
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">
                    <i className="bi bi-lightning-charge-fill"></i>
                  </div>
                </div>
                <Card.Title className="mt-4">Fast Delivery</Card.Title>
                <Card.Text>
                  Get your favorite meals delivered in 30 minutes or less.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="feature-card h-100 animate-on-scroll delay-1">
              <Card.Body className="text-center">
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">
                    <i className="bi bi-star-fill"></i>
                  </div>
                </div>
                <Card.Title className="mt-4">Quality Food</Card.Title>
                <Card.Text>
                  Fresh ingredients and authentic recipes for the best taste.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="feature-card h-100 animate-on-scroll delay-2">
              <Card.Body className="text-center">
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">
                    <i className="bi bi-shield-fill-check"></i>
                  </div>
                </div>
                <Card.Title className="mt-4">Secure Payment</Card.Title>
                <Card.Text>
                  Multiple payment options with secure checkout process.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <div className="categories-section py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-title section-title">Popular Categories</h2>
            <p className="section-subtitle">Explore our delicious menu</p>
          </div>
          <Row className="g-4">
            {['Pizza', 'Burger', 'Pasta', 'Salad', 'Drinks', 'Dessert'].map(
              (category, index) => (
                <Col md={4} lg={2} key={category}>
                  <Link
                    to={`/menu?category=${category}`}
                    className="text-decoration-none"
                  >
                    <div className={`category-card animate-on-scroll delay-${index % 3}`}>
                      <div className="category-icon">
                        {category === 'Pizza' && '🍕'}
                        {category === 'Burger' && '🍔'}
                        {category === 'Pasta' && '🍝'}
                        {category === 'Salad' && '🥗'}
                        {category === 'Drinks' && '🥤'}
                        {category === 'Dessert' && '🍰'}
                      </div>
                      <h5 className="category-name">{category}</h5>
                    </div>
                  </Link>
                </Col>
              )
            )}
          </Row>
        </Container>
      </div>

      <Container className="py-5 text-center cta-section">
        <div className="cta-content">
          <h2 className="display-title mb-4">Ready to Order?</h2>
          <p className="lead mb-4">
            Browse our menu and place your order now!
          </p>
          <Button as={Link} to="/menu" variant="primary" size="lg" className="pulse-button">
            <i className="bi bi-cart-plus me-2"></i>
            Start Ordering
          </Button>
        </div>
      </Container>
    </div>
  );
}

export default HomeSimple;
