const mongoose = require('mongoose');
const dotenv = require('dotenv');
const MenuItem = require('./models/MenuItem');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();

const menuItems = [
  {
    name: 'Margherita Pizza',
    description: 'Classic pizza with tomato sauce, mozzarella cheese, and fresh basil',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400',
    category: 'Pizza',
    preparationTime: 25
  },
  {
    name: 'Pepperoni Pizza',
    description: 'Delicious pizza topped with pepperoni slices and mozzarella cheese',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
    category: 'Pizza',
    preparationTime: 25
  },
  {
    name: 'Classic Burger',
    description: 'Juicy beef patty with lettuce, tomato, onions, and special sauce',
    price: 10.99,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
    category: 'Burger',
    preparationTime: 15
  },
  {
    name: 'Cheese Burger',
    description: 'Beef patty with melted cheddar cheese, lettuce, and pickles',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400',
    category: 'Burger',
    preparationTime: 15
  },
  {
    name: 'Chicken Burger',
    description: 'Grilled chicken breast with mayo, lettuce, and tomato',
    price: 11.49,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400',
    category: 'Burger',
    preparationTime: 18
  },
  {
    name: 'Spaghetti Carbonara',
    description: 'Creamy pasta with bacon, egg, and parmesan cheese',
    price: 13.99,
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400',
    category: 'Pasta',
    preparationTime: 20
  },
  {
    name: 'Penne Arrabbiata',
    description: 'Spicy tomato sauce pasta with garlic and red chili peppers',
    price: 12.49,
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400',
    category: 'Pasta',
    preparationTime: 20
  },
  {
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce with Caesar dressing, croutons, and parmesan',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
    category: 'Salad',
    preparationTime: 10
  },
  {
    name: 'Greek Salad',
    description: 'Mixed greens with feta cheese, olives, tomatoes, and cucumber',
    price: 9.49,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
    category: 'Salad',
    preparationTime: 10
  },
  {
    name: 'Coca Cola',
    description: 'Refreshing cold Coca Cola (330ml)',
    price: 2.49,
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400',
    category: 'Drinks',
    preparationTime: 5
  },
  {
    name: 'Orange Juice',
    description: 'Fresh squeezed orange juice (250ml)',
    price: 3.99,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
    category: 'Drinks',
    preparationTime: 8
  },
  {
    name: 'Chocolate Cake',
    description: 'Rich chocolate cake with chocolate frosting',
    price: 6.99,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
    category: 'Dessert',
    preparationTime: 10
  },
  {
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee and mascarpone',
    price: 7.49,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
    category: 'Dessert',
    preparationTime: 10
  }
];

const adminUser = {
  name: 'Admin User',
  email: 'admin@fooddelivery.com',
  password: 'admin123',
  phone: '1234567890',
  role: 'admin',
  address: {
    street: '123 Admin St',
    city: 'Admin City',
    state: 'AC',
    zipCode: '12345'
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await MenuItem.deleteMany();
    await User.deleteMany();

    console.log('Existing data cleared');

    // Insert menu items
    await MenuItem.insertMany(menuItems);
    console.log('Menu items seeded');

    // Create admin user
    await User.create(adminUser);
    console.log('Admin user created');

    console.log('Database seeded successfully!');
    console.log('\nAdmin Credentials:');
    console.log('Email: admin@fooddelivery.com');
    console.log('Password: admin123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();