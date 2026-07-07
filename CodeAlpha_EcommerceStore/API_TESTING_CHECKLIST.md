# API Testing Checklist

## Development Environment Tests

### Backend Health
- [ ] Server starts successfully on port 5000
- [ ] Health check endpoint works: `GET /api/v1/health`

### Authentication
- [ ] POST /auth/register - Register a new user
- [ ] POST /auth/login - Login user and receive JWT
- [ ] GET /auth/me - Get current user profile
- [ ] PUT /auth/profile - Update user profile
- [ ] POST /auth/logout - Logout user

### Products & Categories
- [ ] GET /categories - Load all categories
- [ ] GET /products - Load all products with pagination
- [ ] GET /products/featured - Load featured products
- [ ] GET /products/trending - Load trending products
- [ ] GET /products/:id - Get product details
- [ ] GET /products/search - Search products

### Cart
- [ ] POST /cart/add - Add item to cart
- [ ] GET /cart - View cart
- [ ] PUT /cart/update/:productId - Update item quantity
- [ ] DELETE /cart/remove/:productId - Remove item
- [ ] DELETE /cart/clear - Clear cart

### Wishlist
- [ ] POST /wishlist/add - Add item to wishlist
- [ ] GET /wishlist - View wishlist
- [ ] DELETE /wishlist/remove/:productId - Remove item
- [ ] POST /wishlist/move-to-cart/:productId - Move item to cart

### Orders
- [ ] POST /orders/place - Place an order
- [ ] GET /orders - Get order history
- [ ] GET /orders/:id - Get order details
- [ ] GET /orders/track/:id - Track order

### Coupons
- [ ] POST /coupons/apply - Apply coupon code

### CORS
- [ ] Frontend (localhost:5500) can call backend
- [ ] Credentials are properly sent with requests
- [ ] Cookies are set correctly

---

## Production Environment Tests

### Backend Health
- [ ] Backend accessible at `https://ecommerce-store-9nf7.onrender.com`
- [ ] Health check endpoint works
- [ ] Cold start retry mechanism works

### Frontend Access
- [ ] Frontend accessible at `https://ecommerce-store-sepia-two.vercel.app`
- [ ] Frontend connects to production backend

### Functionality
- [ ] All authentication flows work
- [ ] All product features work
- [ ] All cart/wishlist/order features work
- [ ] CORS properly configured for Vercel origin

---

## Edge Cases

- [ ] Server timeout handling
- [ ] Server error handling
- [ ] Invalid token handling
- [ ] Missing required fields validation
- [ ] Pagination beyond available pages
- [ ] Search with no results
