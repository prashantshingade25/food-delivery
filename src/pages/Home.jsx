import { useEffect, useRef } from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

function Home() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);
  const imageRef = useRef(null);
  const featuresRef = useRef([]);
  const categoriesRef = useRef([]);

  useEffect(() => {
    // Add small delay to ensure DOM is ready
    const initAnimations = setTimeout(() => {
      // Hero Section Animations with null checks
      if (titleRef.current && subtitleRef.current && buttonsRef.current && imageRef.current) {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from(titleRef.current, {
          y: 100,
          opacity: 0,
          duration: 1,
        })
          .from(
            subtitleRef.current,
            {
              y: 50,
              opacity: 0,
              duration: 0.8,
            },
            '-=0.5'
          )
          .from(
            buttonsRef.current.children,
            {
              y: 30,
              opacity: 0,
              duration: 0.6,
              stagger: 0.2,
            },
            '-=0.4'
          )
          .from(
            imageRef.current,
            {
              x: 100,
              opacity: 0,
              rotation: 10,
              duration: 1,
            },
            '-=1'
          );

        // Floating Animation for Image
        gsap.to(imageRef.current, {
          y: -20,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
        });
      }

      // Features Animation with ScrollTrigger
      if (featuresRef.current.length > 0) {
        featuresRef.current.forEach((feature, index) => {
          if (feature) {
            gsap.from(feature, {
              scrollTrigger: {
                trigger: feature,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
              y: 80,
              opacity: 0,
              duration: 0.8,
              delay: index * 0.2,
            });
          }
        });
      }

      // Categories Animation
      if (categoriesRef.current.length > 0) {
        categoriesRef.current.forEach((category, index) => {
          if (category) {
            gsap.from(category, {
              scrollTrigger: {
                trigger: category,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
              scale: 0,
              opacity: 0,
              rotation: 180,
              duration: 0.6,
              delay: index * 0.1,
            });
          }
        });
      }
    }, 100);

    // Cleanup function
    return () => {
      clearTimeout(initAnimations);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const addToFeatureRefs = (el) => {
    if (el && !featuresRef.current.includes(el)) {
      featuresRef.current.push(el);
    }
  };

  const addToCategoryRefs = (el) => {
    if (el && !categoriesRef.current.includes(el)) {
      categoriesRef.current.push(el);
    }
  };

  return (
    <div className="home-page">
      <div className="animated-bg"></div>

      <div className="hero-section" ref={heroRef}>
        <Container>
          <Row className="align-items-center min-vh-90">
            <Col lg={6} className="text-center text-lg-start">
              <h1 className="display-title hero-title" ref={titleRef}>
                Delicious Food
                <br />
                <span className="gradient-text">Delivered Fast</span>
              </h1>
              <p className="lead hero-subtitle" ref={subtitleRef}>
                Order from our wide selection of pizzas, burgers, pasta, and more.
                <br />
                Fresh ingredients, fast delivery, and amazing taste! 🍕✨
              </p>
              <div className="hero-buttons" ref={buttonsRef}>
                <Button as={Link} to="/menu" variant="primary" size="lg" className="me-3 pulse-button">
                  <i className="bi bi-bag-heart me-2"></i>
                  Order Now
                </Button>
                <Button as={Link} to="/menu" variant="outline-primary" size="lg">
                  View Menu
                </Button>
              </div>

              <Row className="mt-5 stats-row">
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
              <div className="hero-image-wrapper" ref={imageRef}>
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
          <Col md={4} ref={addToFeatureRefs}>
            <Card className="feature-card h-100">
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

          <Col md={4} ref={addToFeatureRefs}>
            <Card className="feature-card h-100">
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

          <Col md={4} ref={addToFeatureRefs}>
            <Card className="feature-card h-100">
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
              (category) => (
                <Col md={4} lg={2} key={category}>
                  <Link
                    to={`/menu?category=${category}`}
                    className="text-decoration-none"
                  >
                    <div className="category-card" ref={addToCategoryRefs}>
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

export default Home;
