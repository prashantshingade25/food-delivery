# Food Delivery App - Frontend

Modern, responsive food delivery application built with React, Redux, and Bootstrap.

## Features

- 🎨 Modern UI with Bootstrap 5
- 🔐 User Authentication (Login/Register)
- 🍕 Browse Menu with Category Filters
- 🛒 Shopping Cart with Quantity Management
- 📦 Order Placement and Tracking
- 🔄 Real-time Order Status Updates (Socket.IO)
- 📱 Fully Responsive Design
- ⚡ Fast Performance with Vite
- 🧪 Testing Setup with Vitest

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **UI Framework**: React Bootstrap
- **Styling**: Bootstrap 5 + Custom CSS
- **Icons**: Bootstrap Icons
- **HTTP Client**: Axios
- **Real-time**: Socket.IO Client
- **Notifications**: React Toastify
- **Testing**: Vitest + React Testing Library

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

3. Start development server:
```bash
npm run dev
```

The app will run on `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests
- `npm run test:ui` - Run tests with UI

## Project Structure

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx       # Navigation bar
│   │   ├── MenuItem.jsx         # Menu item card
│   │   ├── Loader.jsx           # Loading spinner
│   │   └── PrivateRoute.jsx     # Protected route wrapper
│   ├── pages/
│   │   ├── Home.jsx             # Landing page
│   │   ├── Login.jsx            # Login page
│   │   ├── Register.jsx         # Registration page
│   │   ├── Menu.jsx             # Menu listing
│   │   ├── Cart.jsx             # Shopping cart
│   │   ├── Checkout.jsx         # Checkout page
│   │   ├── Orders.jsx           # Order history
│   │   └── OrderDetails.jsx     # Order tracking
│   ├── store/
│   │   ├── store.js             # Redux store configuration
│   │   └── slices/
│   │       ├── authSlice.js     # Auth state management
│   │       ├── menuSlice.js     # Menu state management
│   │       ├── cartSlice.js     # Cart state management
│   │       └── orderSlice.js    # Order state management
│   ├── test/
│   │   └── setup.js             # Test configuration
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # Global styles
│   ├── main.jsx                 # Entry point
│   └── index.css                # Base styles
├── index.html
├── vite.config.js
└── package.json
```

## Features in Detail

### Authentication
- User registration with validation
- JWT-based authentication
- Protected routes for authenticated users
- Persistent login with localStorage

### Menu Browsing
- Browse all menu items
- Filter by category (Pizza, Burger, Pasta, etc.)
- View item details (name, description, price, preparation time)
- Add items to cart

### Shopping Cart
- Add/remove items
- Update quantities
- Calculate totals
- Persistent cart with localStorage

### Order Management
- Place orders with delivery details
- View order history
- Track order status in real-time
- Cancel orders (before delivery)

### Real-time Updates
- Socket.IO integration for live order status updates
- Automatic UI updates when order status changes
- Toast notifications for status changes

## Environment Variables

- `VITE_API_URL` - Backend API URL
- `VITE_SOCKET_URL` - Socket.IO server URL

## Building for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

## Deployment

The app can be deployed to:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static hosting service

For Vercel:
```bash
vercel --prod
```

## Key Components

### State Management
Redux Toolkit is used for global state management with the following slices:
- **auth**: User authentication state
- **menu**: Menu items and categories
- **cart**: Shopping cart state
- **order**: Order history and current order

### Real-time Features
Socket.IO client connects to the backend to receive real-time order updates:
- Connects when viewing order details
- Joins order-specific room
- Listens for status updates
- Updates Redux state automatically

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Submit a pull request

## License

MIT
