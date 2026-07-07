# CodeAlpha Ecommerce Store Backend

This directory contains the backend foundation and the completed authentication module for the ecommerce store.

## Included features
- Express application setup
- MongoDB connection layer
- Environment configuration
- Centralized error handling
- JWT-based auth middleware
- Protected route middleware and admin middleware
- User model with hashed passwords
- Authentication controllers for register, login, logout, profile, password changes, forgot/reset password, and account deletion
- Validation and response helpers

## Authentication API routes
- POST /api/v1/auth/register
- POST /api/v1/auth/login
- POST /api/v1/auth/logout
- GET /api/v1/auth/me
- PUT /api/v1/auth/profile
- PUT /api/v1/auth/change-password
- POST /api/v1/auth/forgot-password
- POST /api/v1/auth/reset-password
- DELETE /api/v1/auth/delete-account

## Product & Category API routes
- GET /api/v1/categories
- POST /api/v1/categories
- PUT /api/v1/categories/:id
- DELETE /api/v1/categories/:id
- GET /api/v1/products
- GET /api/v1/products/featured
- GET /api/v1/products/trending
- GET /api/v1/products/best-sellers
- GET /api/v1/products/search
- GET /api/v1/products/related/:id
- POST /api/v1/products
- PUT /api/v1/products/:id
- DELETE /api/v1/products/:id

## Cart, Wishlist, Orders & Coupons
- GET /api/v1/cart
- POST /api/v1/cart/add
- PUT /api/v1/cart/update/:productId
- DELETE /api/v1/cart/remove/:productId
- DELETE /api/v1/cart/clear
- GET /api/v1/wishlist
- POST /api/v1/wishlist/add
- DELETE /api/v1/wishlist/remove/:productId
- POST /api/v1/wishlist/move-to-cart/:productId
- POST /api/v1/orders/place
- PUT /api/v1/orders/cancel/:id
- GET /api/v1/orders/:id
- GET /api/v1/orders
- GET /api/v1/orders/track/:id
- GET /api/v1/coupons
- POST /api/v1/coupons/apply
- POST /api/v1/coupons
- PUT /api/v1/coupons/:id
- DELETE /api/v1/coupons/:id

## Admin Dashboard API routes
- GET /api/v1/admin/dashboard
- GET /api/v1/admin/users
- GET /api/v1/admin/users/:id
- PUT /api/v1/admin/users/:id
- DELETE /api/v1/admin/users/:id
- POST /api/v1/admin/users/:id/block
- POST /api/v1/admin/users/:id/unblock
- POST /api/v1/admin/products/bulk-delete
- POST /api/v1/admin/products/bulk-update
- GET /api/v1/admin/orders
- PUT /api/v1/admin/orders/:id/status
- PUT /api/v1/admin/orders/:id/cancel
- PUT /api/v1/admin/orders/:id/refund
- GET /api/v1/admin/analytics
- GET /api/v1/admin/activity-log

## Run locally
```bash
npm install
npm run dev
```

## Seed demo data
```bash
node seed.js
```

## Environment variables
Copy .env.example to .env and adjust values before starting the server.

## Authentication notes
- Passwords are hashed before storage.
- JWTs are issued on successful login and registration.
- Tokens are expected in cookies or the Authorization header.
- Password reset is mocked for now and returns a reset token in the response.
