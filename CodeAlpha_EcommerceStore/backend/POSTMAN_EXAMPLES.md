# Authentication API Examples

## Register
POST /api/v1/auth/register
Content-Type: application/json

{
  "firstName": "Ava",
  "lastName": "Miller",
  "email": "ava@example.com",
  "phone": "+1 555 0148",
  "password": "StrongPass123!"
}

## Login
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "ava@example.com",
  "password": "StrongPass123!"
}

## Get Current User
GET /api/v1/auth/me
Authorization: Bearer <token>

## Update Profile
PUT /api/v1/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "address": "120 Market Street",
  "city": "New York",
  "state": "NY",
  "country": "USA",
  "zip": "10001"
}

## Change Password
PUT /api/v1/auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "StrongPass123!",
  "newPassword": "NewStrongPass456!"
}

## Add To Cart
POST /api/v1/cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "<productId>",
  "quantity": 2
}

## Update Cart Quantity
PUT /api/v1/cart/update/<productId>
Authorization: Bearer <token>
Content-Type: application/json

{
  "quantity": 3
}

## Get Cart
GET /api/v1/cart
Authorization: Bearer <token>

## Add To Wishlist
POST /api/v1/wishlist/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "<productId>"
}

## Move Wishlist Item To Cart
POST /api/v1/wishlist/move-to-cart/<productId>
Authorization: Bearer <token>

## Place Order
POST /api/v1/orders/place
Authorization: Bearer <token>
Content-Type: application/json

{
  "shippingAddress": {
    "fullName": "Ava Miller",
    "phone": "+1 555 0148",
    "addressLine1": "120 Market Street",
    "city": "New York",
    "state": "NY",
    "country": "USA",
    "zipCode": "10001"
  },
  "billingAddress": {
    "fullName": "Ava Miller",
    "phone": "+1 555 0148",
    "addressLine1": "120 Market Street",
    "city": "New York",
    "state": "NY",
    "country": "USA",
    "zipCode": "10001"
  },
  "paymentMethod": "cod",
  "couponCode": "SAVE10"
}

## Get Orders
GET /api/v1/orders
Authorization: Bearer <token>

## Create Coupon (Admin)
POST /api/v1/coupons
Authorization: Bearer <token>
Content-Type: application/json

{
  "code": "SAVE10",
  "description": "10% off",
  "discountType": "percentage",
  "percentage": 10,
  "minimumPurchase": 500,
  "maximumDiscount": 100,
  "expiryDate": "2026-12-31T23:59:59.000Z",
  "usageLimit": 10,
  "active": true
}

## Apply Coupon
POST /api/v1/coupons/apply
Authorization: Bearer <token>
Content-Type: application/json

{
  "code": "SAVE10",
  "subtotal": 1000
}

## Admin Dashboard
GET /api/v1/admin/dashboard
Authorization: Bearer <token>

## Get All Users (Admin)
GET /api/v1/admin/users?page=1&limit=10&search=ava
Authorization: Bearer <token>

## Block User (Admin)
POST /api/v1/admin/users/<userId>/block
Authorization: Bearer <token>
Content-Type: application/json

{
  "reason": "Suspicious activity"
}

## Update Order Status (Admin)
PUT /api/v1/admin/orders/<orderId>/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "shipped"
}

## Bulk Update Products (Admin)
POST /api/v1/admin/products/bulk-update
Authorization: Bearer <token>
Content-Type: application/json

{
  "ids": ["<productId1>", "<productId2>"],
  "updates": {
    "status": "published"
  }
}
