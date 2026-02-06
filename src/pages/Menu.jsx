import { useEffect, useState } from 'react';
import { Container, Row, Col, Button, ButtonGroup } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { getMenuItems, setCategory } from '../store/slices/menuSlice';
import MenuItem from '../components/MenuItem';
import Loader from '../components/Loader';

const categories = ['All', 'Pizza', 'Burger', 'Pasta', 'Salad', 'Drinks', 'Dessert'];

function Menu() {
  const dispatch = useDispatch();
  const { menuItems, isLoading, selectedCategory } = useSelector((state) => state.menu);

  useEffect(() => {
    dispatch(getMenuItems(selectedCategory));
  }, [dispatch, selectedCategory]);

  const handleCategoryChange = (category) => {
    dispatch(setCategory(category));
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <Container className="py-5">
      <h1 className="text-center mb-4">Our Menu</h1>
      
      <div className="text-center mb-4">
        <ButtonGroup className="flex-wrap">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'primary' : 'outline-primary'}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </Button>
          ))}
        </ButtonGroup>
      </div>

      <Row className="g-4">
        {menuItems.map((item) => (
          <Col key={item._id} sm={6} md={4} lg={3}>
            <MenuItem item={item} />
          </Col>
        ))}
      </Row>

      {menuItems.length === 0 && (
        <div className="text-center py-5">
          <h4>No items found in this category</h4>
        </div>
      )}
    </Container>
  );
}

export default Menu;
