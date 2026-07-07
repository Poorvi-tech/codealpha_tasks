# CodeAlpha Ecommerce Store

A full-stack ecommerce platform with React frontend and Express backend.

## Project Structure

```
.
├── backend/          # Express API backend
├── frontend/         # Static HTML/CSS/JS frontend
└── scripts/          # Utility scripts
```

## Local Development Setup

### Prerequisites

- Node.js 18+
- MongoDB 6+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment variables:
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your configuration

4. Seed the database with demo data (optional):
   ```bash
   node seed.js
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```
   Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Open `index.html` in your browser or use a local server like:
   ```bash
   # Using Python
   python -m http.server 5500
   
   # Or using Live Server (VS Code extension)
   ```
   Frontend will run on `http://localhost:5500`

## Production Deployment

### Backend (Render)

The backend is configured for Render deployment:
- Set environment variables in Render dashboard
- The backend is available at: `https://ecommerce-store-9nf7.onrender.com`

### Frontend (Vercel)

The frontend is configured for Vercel deployment:
- The frontend is available at: `https://ecommerce-store-sepia-two.vercel.app`

## API Configuration

### Frontend Config

The frontend automatically detects the environment:
- **Development**: Uses `http://localhost:5000/api/v1`
- **Production**: Uses `https://ecommerce-store-9nf7.onrender.com/api/v1`

Configuration is in `frontend/js/config.js`.

### Backend CORS

The backend is configured to allow:
- `http://localhost:3000`
- `http://localhost:5500`
- `http://127.0.0.1:5500`
- `https://ecommerce-store-sepia-two.vercel.app`

## API Endpoints

### Authentication

- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout
- `GET /api/v1/auth/me` - Get current user
- `PUT /api/v1/auth/profile` - Update user profile

### Products & Categories

- `GET /api/v1/categories` - Get all categories
- `GET /api/v1/products` - Get all products (supports filtering, search, pagination)
- `GET /api/v1/products/featured` - Get featured products
- `GET /api/v1/products/trending` - Get trending products
- `GET /api/v1/products/search` - Search products
- `GET /api/v1/products/:id` - Get product by ID

### Cart

- `GET /api/v1/cart` - Get user's cart
- `POST /api/v1/cart/add` - Add item to cart
- `PUT /api/v1/cart/update/:productId` - Update cart item
- `DELETE /api/v1/cart/remove/:productId` - Remove item from cart
- `DELETE /api/v1/cart/clear` - Clear cart

### Wishlist

- `GET /api/v1/wishlist` - Get user's wishlist
- `POST /api/v1/wishlist/add` - Add item to wishlist
- `DELETE /api/v1/wishlist/remove/:productId` - Remove item from wishlist
- `POST /api/v1/wishlist/move-to-cart/:productId` - Move item to cart

### Orders

- `POST /api/v1/orders/place` - Place an order
- `GET /api/v1/orders` - Get user's orders
- `GET /api/v1/orders/:id` - Get order by ID
- `GET /api/v1/orders/track/:id` - Track an order

### Coupons

- `POST /api/v1/coupons/apply` - Apply a coupon

### Admin

- `GET /api/v1/admin/dashboard` - Admin dashboard
- `GET /api/v1/admin/users` - List users
- `GET /api/v1/admin/orders` - List orders
- `GET /api/v1/admin/analytics` - Analytics data

## Environment Variables

### Backend (.env)

```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/codealpha_ecommerce
JWT_SECRET=change_this_super_secret_key
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:3000,http://localhost:5500,http://127.0.0.1:5500,https://ecommerce-store-sepia-two.vercel.app
```

## API Testing Checklist

### Development Environment
- [ ] Backend server starts on `http://localhost:5000`
- [ ] Frontend loads on `http://localhost:5500`
- [ ] Health check endpoint works: `GET /api/v1/health`
- [ ] Authentication: Register new user
- [ ] Authentication: Login user
- [ ] Authentication: Logout user
- [ ] Authentication: View profile
- [ ] Products: Load all products
- [ ] Products: Load featured products
- [ ] Products: Load trending products
- [ ] Products: Search products
- [ ] Categories: Load all categories
- [ ] Cart: Add item to cart
- [ ] Cart: View cart
- [ ] Cart: Update item quantity
- [ ] Cart: Remove item from cart
- [ ] Wishlist: Add item to wishlist
- [ ] Wishlist: View wishlist
- [ ] Wishlist: Remove item from wishlist
- [ ] Orders: Place an order
- [ ] Orders: View orders
- [ ] Orders: Track an order
- [ ] CORS: Frontend can communicate with backend

### Production Environment
- [ ] Backend accessible at `https://ecommerce-store-9nf7.onrender.com`
- [ ] Frontend accessible at `https://ecommerce-store-sepia-two.vercel.app`
- [ ] Health check endpoint works
- [ ] All authentication flows work
- [ ] All product flows work
- [ ] All cart/wishlist/order flows work
- [ ] CORS properly configured for production
- [ ] Cold start retry mechanism works

## Features Implemented

### Frontend
- Environment-aware API configuration
- Reusable API service layer
- JWT-based authentication
- Token refresh and invalidation
- Automatic redirect on unauthorized
- Loading and error states
- Retry mechanism for cold starts
- Responsive design
- Dark/light theme toggle

### Backend
- Express.js server
- MongoDB with Mongoose
- JWT authentication
- CORS configuration for dev/prod
- Rate limiting
- Security middleware (helmet, compression)
- Request logging
- Centralized error handling
- Comprehensive API endpoints

## Known Issues

- None at this time

## Files Modified

### Frontend
- `frontend/js/config.js` - Environment configuration
- `frontend/js/api.js` - API service layer

### Backend
- `backend/app.js` - CORS configuration
- `backend/.env.example` - Updated environment variables

## Verification

Both Local and Production environments are configured to work correctly:
- Local: Frontend on localhost:5500, Backend on localhost:5000
- Production: Frontend on Vercel, Backend on Render
