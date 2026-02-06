# Food Delivery App - Backend

RESTful API for Food Delivery Application built with Node.js, Express, and MongoDB.

## Features

- 🔐 JWT Authentication & Authorization
- 👤 User Registration & Login
- 🍕 Menu Management (CRUD)
- 🛒 Order Management
- 📊 Order Status Tracking
- 🔄 Real-time Updates with Socket.IO
- ✅ Input Validation
- 🧪 Comprehensive Test Coverage
- 🔒 Role-based Access Control (User/Admin)

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Real-time Communication**: Socket.IO
- **Validation**: express-validator
- **Testing**: Jest & Supertest
- **Logging**: Morgan

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file in the root directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/food-delivery
JWT_SECRET=your_super_secret_jwt_key_change_in_production_min_32_chars
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

3. Seed the database with sample data:
```bash
node seed.js
```

This will create:
- Sample menu items (pizzas, burgers, pasta, salads, drinks, desserts)
- Admin user (email: admin@fooddelivery.com, password: admin123)

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will run on `http://localhost:5000`

## Testing

Run all tests with coverage:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | Login user | Public |
| GET | `/me` | Get current user | Private |

### Menu Routes (`/api/menu`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all menu items | Public |
| GET | `/:id` | Get single menu item | Public |
| POST | `/` | Create menu item | Admin |
| PUT | `/:id` | Update menu item | Admin |
| DELETE | `/:id` | Delete menu item | Admin |

### Order Routes (`/api/orders`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/` | Create new order | Private |
| GET | `/myorders` | Get user's orders | Private |
| GET | `/:id` | Get single order | Private |
| GET | `/` | Get all orders | Admin |
| PUT | `/:id/status` | Update order status | Admin |
| PUT | `/:id/cancel` | Cancel order | Private |

## API Request/Response Examples

### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  }
}
```

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Order
```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "menuItem": "menuItemId",
      "quantity": 2
    }
  ],
  "deliveryDetails": {
    "name": "John Doe",
    "phone": "1234567890",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001"
    }
  }
}
```

## Database Models

### User Model
- name
- email (unique)
- password (hashed)
- phone
- address (street, city, state, zipCode)
- role (user/admin)

### MenuItem Model
- name
- description
- price
- image
- category
- isAvailable
- preparationTime

### Order Model
- user (reference)
- items (array of order items)
- deliveryDetails
- totalAmount
- status (Order Received, Preparing, Out for Delivery, Delivered, Cancelled)
- estimatedDeliveryTime

## Socket.IO Events

### Client → Server
- `joinOrder`: Join a specific order room for real-time updates

### Server → Client
- `orderCreated`: Emitted when a new order is created
- `orderStatusUpdate`: Emitted when order status changes

## Error Handling

All endpoints return errors in the following format:
```json
{
  "success": false,
  "message": "Error message here"
}
```

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based authorization
- Input validation and sanitization
- Protected routes
- CORS configuration

## Project Structure

```
backend/
├── config/
│   └── db.js                 # Database connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── menuController.js     # Menu management logic
│   └── orderController.js    # Order management logic
├── middleware/
│   ├── auth.js               # Authentication middleware
│   ├── errorHandler.js       # Global error handler
│   └── validation.js         # Input validation
├── models/
│   ├── User.js               # User schema
│   ├── MenuItem.js           # MenuItem schema
│   └── Order.js              # Order schema
├── routes/
│   ├── authRoutes.js         # Auth routes
│   ├── menuRoutes.js         # Menu routes
│   └── orderRoutes.js        # Order routes
├── tests/
│   ├── auth.test.js          # Auth tests
│   ├── menu.test.js          # Menu tests
│   └── order.test.js         # Order tests
├── utils/
│   └── jwt.js                # JWT utilities
├── .env.example              # Environment variables template
├── .gitignore
├── package.json
├── seed.js                   # Database seeder
└── server.js                 # Entry point
```

## Admin Credentials (After Seeding)

**Email**: admin@fooddelivery.com  
**Password**: admin123

Use these credentials to test admin features like:
- Creating/updating/deleting menu items
- Viewing all orders
- Updating order status

## License

MIT
