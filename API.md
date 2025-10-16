# 📡 Short POS API Documentation# Short POS API Documentation



**Base URL:** `http://localhost:5000/api/v1`  ## Base URL

**Version:** 1.0.0  ```

**Last Updated:** October 16, 2025http://localhost:5000/api/v1

```

---

## Authentication

## 📋 Table of Contents

All protected endpoints require a Bearer token in the Authorization header:

1. [Authentication](#-authentication)```

2. [Users](#-users)Authorization: Bearer <access_token>

3. [Roles](#-roles)```

4. [Categories](#-categories)

5. [Products](#-products)---

6. [Orders](#-orders)

7. [Reports](#-reports)## 🔐 Authentication Endpoints

8. [Response Format](#-response-format)

9. [Error Codes](#-error-codes)### 1. Request Login

Request login by providing phone number (Step 1 of 2-step login).

---

**Endpoint:** `POST /auth/request-login`

## 🔐 Authentication

**Request Body:**

### Headers```json

```http{

Authorization: Bearer {access_token}  "phone": "0899999999"

Content-Type: application/json}

``````



### 1. Request Login (Step 1/2)**Response:** `200 OK`

```http```json

POST /auth/request-login{

```  "success": true,

  "message": "Phone verified",

**Request:**  "data": {

```json    "phone": "0899999999",

{    "message": "Please enter your PIN"

  "phone": "0899999999"  }

}}

``````



**Response:** `200 OK`**Error Response:** `400 Bad Request`

```json```json

{{

  "success": true,  "success": false,

  "message": "Phone verified. Please enter PIN",  "message": "Phone number not registered"

  "data": {}

    "phone": "0899999999"```

  }

}---

```

### 2. Login

**Errors:**Complete login by providing PIN (Step 2 of 2-step login).

- `400` - Invalid phone format

- `404` - Phone not registered**Endpoint:** `POST /auth/login`

- `423` - Account locked (too many failed attempts)

**Request Body:**

---```json

{

### 2. Login (Step 2/2)  "phone": "0899999999",

```http  "pin": "123456"

POST /auth/login}

``````



**Request:****Response:** `200 OK`

```json```json

{{

  "phone": "0899999999",  "success": true,

  "pin": "123456"  "message": "Login successful",

}  "data": {

```    "user": {

      "id": 1,

**Response:** `200 OK`      "phone": "0899999999",

```json      "name": "Admin User",

{      "role": "admin"

  "success": true,    },

  "message": "Login successful",    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",

  "data": {    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",

    "user": {    "expiresIn": "15m"

      "id": 1,  }

      "name": "Admin User",}

      "phone": "0899999999",```

      "role": {

        "id": 1,---

        "name": "ผู้ดูแลระบบ",

        "slug": "admin"### 3. Refresh Token

      },Get a new access token using refresh token.

      "is_active": true

    },**Endpoint:** `POST /auth/refresh`

    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",

    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."**Request Body:**

  }```json

}{

```  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

}

**Errors:**```

- `401` - Invalid PIN

- `423` - Account locked**Response:** `200 OK`

```json

---{

  "success": true,

### 3. Refresh Token  "message": "Token refreshed",

```http  "data": {

POST /auth/refresh    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",

```    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",

    "expiresIn": "15m"

**Request:**  }

```json}

{```

  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

}---

```

### 4. Logout

**Response:** `200 OK`Logout and invalidate refresh token.

```json

{**Endpoint:** `POST /auth/logout`

  "success": true,

  "data": {**Headers:** `Authorization: Bearer <token>`

    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",

    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."**Request Body:**

  }```json

}{

```  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

}

---```



### 4. Logout**Response:** `200 OK`

```http```json

POST /auth/logout{

Authorization: Bearer {access_token}  "success": true,

```  "message": "Logout successful"

}

**Response:** `200 OK````

```json

{---

  "success": true,

  "message": "Logout successful"## 📦 Product Endpoints

}

```### 1. Get All Products

Get list of products with optional filters.

---

**Endpoint:** `GET /products`

### 5. Get Current User

```http**Headers:** `Authorization: Bearer <token>`

GET /auth/me

Authorization: Bearer {access_token}**Query Parameters:**

```- `page` (optional): Page number (default: 1)

- `limit` (optional): Items per page (default: 20)

**Response:** `200 OK`- `category` (optional): Filter by category ID

```json- `status` (optional): Filter by status (active/inactive)

{- `q` (optional): Search query

  "success": true,

  "data": {**Example:**

    "id": 1,```

    "name": "Admin User",GET /products?q=น้ำดื่ม&status=active&page=1&limit=10

    "phone": "0899999999",```

    "role": {

      "id": 1,**Response:** `200 OK`

      "name": "ผู้ดูแลระบบ",```json

      "slug": "admin"{

    },  "success": true,

    "is_active": true,  "message": "Products retrieved",

    "created_at": "2025-10-16T07:01:34.000Z"  "data": {

  }    "products": [

}      {

```        "id": 1,

        "sku": "PRD001",

---        "name": "น้ำดื่ม 600ml",

        "description": "น้ำดื่มบริสุทธิ์ขนาด 600ml",

### 6. Change PIN        "category_id": 1,

```http        "category_name": "อาหารและเครื่องดื่ม",

PUT /auth/change-pin        "price": "10.00",

Authorization: Bearer {access_token}        "cost": "7.00",

```        "unit": "ขวด",

        "stock": 100,

**Request:**        "status": "active",

```json        "primary_image": null,

{        "created_at": "2024-01-15T10:30:00.000Z"

  "oldPin": "123456",      }

  "newPin": "654321"    ],

}    "pagination": {

```      "total": 50,

      "page": 1,

**Response:** `200 OK`      "limit": 10,

```json      "totalPages": 5,

{      "hasNext": true,

  "success": true,      "hasPrev": false

  "message": "PIN changed successfully"    }

}  }

```}

```

---

---

## 👥 Users

### 2. Get Product by ID

**Base Path:** `/users`  Get detailed information about a specific product.

**Permissions:** Admin only (except GET /me)

**Endpoint:** `GET /products/:id`

### 1. List Users

```http**Headers:** `Authorization: Bearer <token>`

GET /users?page=1&limit=20&role=admin&search=john

Authorization: Bearer {access_token}**Response:** `200 OK`

``````json

{

**Query Parameters:**  "success": true,

- `page` (number, default: 1)  "message": "Product retrieved",

- `limit` (number, default: 20, max: 100)  "data": {

- `role` (string, optional) - Filter by role slug    "id": 1,

- `search` (string, optional) - Search by name or phone    "sku": "PRD001",

- `is_active` (boolean, optional)    "name": "น้ำดื่ม 600ml",

    "description": "น้ำดื่มบริสุทธิ์ขนาด 600ml",

**Response:** `200 OK`    "category_id": 1,

```json    "category_name": "อาหารและเครื่องดื่ม",

{    "price": "10.00",

  "success": true,    "cost": "7.00",

  "data": [    "unit": "ขวด",

    {    "stock": 100,

      "id": 1,    "min_stock": 10,

      "name": "Admin User",    "status": "active",

      "phone": "0899999999",    "images": [],

      "role": {    "created_at": "2024-01-15T10:30:00.000Z",

        "id": 1,    "updated_at": "2024-01-15T10:30:00.000Z"

        "name": "ผู้ดูแลระบบ",  }

        "slug": "admin"}

      },```

      "is_active": true,

      "created_at": "2025-10-16T07:01:34.000Z"---

    }

  ],### 3. Create Product (Admin)

  "meta": {Create a new product.

    "page": 1,

    "limit": 20,**Endpoint:** `POST /products`

    "total": 1,

    "totalPages": 1**Headers:** 

  }- `Authorization: Bearer <token>`

}- `Content-Type: application/json`

```

**Required Roles:** `admin`, `manager`

---

**Request Body:**

### 2. Get User by ID```json

```http{

GET /users/:id  "sku": "PRD004",

Authorization: Bearer {access_token}  "name": "ชานมไข่มุก",

```  "description": "ชานมไข่มุกเย็นฉ่ำ",

  "category_id": 1,

**Response:** `200 OK`  "price": 45.00,

```json  "cost": 25.00,

{  "unit": "แก้ว",

  "success": true,  "stock": 100,

  "data": {  "min_stock": 10,

    "id": 1,  "status": "active"

    "name": "Admin User",}

    "phone": "0899999999",```

    "role": {

      "id": 1,**Response:** `201 Created`

      "name": "ผู้ดูแลระบบ",```json

      "slug": "admin"{

    },  "success": true,

    "is_active": true,  "message": "Product created",

    "login_attempts": 0,  "data": {

    "locked_until": null,    "id": 4,

    "created_at": "2025-10-16T07:01:34.000Z",    "sku": "PRD004",

    "updated_at": "2025-10-16T07:27:18.000Z"    "name": "ชานมไข่มุก",

  }    ...

}  }

```}

```

---

---

### 3. Create User

```http### 4. Update Product (Admin)

POST /usersUpdate an existing product.

Authorization: Bearer {access_token}

```**Endpoint:** `PUT /products/:id`



**Request:****Headers:** 

```json- `Authorization: Bearer <token>`

{- `Content-Type: application/json`

  "name": "New User",

  "phone": "0812345678",**Required Roles:** `admin`, `manager`

  "pin": "123456",

  "role_id": 2,**Request Body:** (all fields optional)

  "is_active": true```json

}{

```  "name": "ชานมไข่มุก พรีเมียม",

  "price": 50.00,

**Response:** `201 Created`  "stock": 150

```json}

{```

  "success": true,

  "message": "User created successfully",**Response:** `200 OK`

  "data": {

    "id": 3,---

    "name": "New User",

    "phone": "0812345678",### 5. Delete Product (Admin)

    "role_id": 2,Delete or deactivate a product.

    "is_active": true

  }**Endpoint:** `DELETE /products/:id`

}

```**Headers:** `Authorization: Bearer <token>`



**Validation:****Required Roles:** `admin`, `manager`

- `name`: required, max 100 chars

- `phone`: required, 10 digits, unique**Response:** `200 OK`

- `pin`: required, exactly 6 digits```json

- `role_id`: required, must exist in roles table{

- `is_active`: optional, boolean (default: true)  "success": true,

  "message": "Product deleted successfully"

---}

```

### 4. Update User

```http---

PUT /users/:id

Authorization: Bearer {access_token}## 🛒 Order Endpoints

```

### 1. Get All Orders

**Request:**Get list of orders with optional filters.

```json

{**Endpoint:** `GET /orders`

  "name": "Updated Name",

  "role_id": 3,**Headers:** `Authorization: Bearer <token>`

  "is_active": false

}**Query Parameters:**

```- `page`, `limit`: Pagination

- `status`: Filter by status (created/accepted/picking/packed/completed/cancelled)

**Response:** `200 OK`- `created_by`: Filter by user ID

```json- `date_from`, `date_to`: Filter by date range (YYYY-MM-DD)

{- `order_no`: Search by order number

  "success": true,

  "message": "User updated successfully",**Response:** `200 OK`

  "data": {```json

    "id": 3,{

    "name": "Updated Name",  "success": true,

    "phone": "0812345678",  "message": "Orders retrieved",

    "role_id": 3,  "data": {

    "is_active": false    "orders": [

  }      {

}        "id": 1,

```        "order_no": "ORD-20240115-123456",

        "created_by": 2,

---        "created_by_name": "Sales User",

        "created_by_phone": "0811111111",

### 5. Delete User        "customer_name": null,

```http        "customer_phone": null,

DELETE /users/:id        "status": "created",

Authorization: Bearer {access_token}        "total_amount": "100.00",

```        "item_count": 3,

        "created_at": "2024-01-15T14:30:00.000Z",

**Response:** `200 OK`        "updated_at": "2024-01-15T14:30:00.000Z"

```json      }

{    ],

  "success": true,    "pagination": {...}

  "message": "User deleted successfully"  }

}}

``````



**Note:** Cannot delete yourself or the last admin---



---### 2. Get Order by ID

Get detailed order information including items.

## 🏷️ Categories

**Endpoint:** `GET /orders/:id`

**Base Path:** `/categories`  

**Permissions:** All authenticated users (read), Admin/Manager (write)**Response:** `200 OK`

```json

### 1. List Categories{

```http  "success": true,

GET /categories?is_active=true  "message": "Order retrieved",

```  "data": {

    "id": 1,

**Response:** `200 OK`    "order_no": "ORD-20240115-123456",

```json    "created_by": 2,

{    "created_by_name": "Sales User",

  "success": true,    "status": "created",

  "data": [    "total_amount": "100.00",

    {    "notes": null,

      "id": 1,    "items": [

      "name": "อาหาร",      {

      "description": "อาหารและเครื่องดื่ม",        "id": 1,

      "is_active": true,        "product_id": 1,

      "product_count": 3,        "product_name": "น้ำดื่ม 600ml",

      "created_at": "2025-10-16T07:01:33.000Z"        "sku": "PRD001",

    }        "unit_price": "10.00",

  ]        "qty": 10,

}        "total": "100.00",

```        "unit": "ขวด"

      }

---    ],

    "created_at": "2024-01-15T14:30:00.000Z"

### 2. Get Category  }

```http}

GET /categories/:id```

```

---

**Response:** `200 OK`

```json### 3. Create Order

{Create a new order.

  "success": true,

  "data": {**Endpoint:** `POST /orders`

    "id": 1,

    "name": "อาหาร",**Headers:**

    "description": "อาหารและเครื่องดื่ม",- `Authorization: Bearer <token>`

    "parent_id": null,- `Content-Type: application/json`

    "is_active": true,

    "created_at": "2025-10-16T07:01:33.000Z",**Request Body:**

    "updated_at": "2025-10-16T07:01:33.000Z"```json

  }{

}  "items": [

```    {

      "product_id": 1,

---      "qty": 10

    },

### 3. Create Category    {

```http      "product_id": 2,

POST /categories      "qty": 5,

Authorization: Bearer {access_token}      "unit_price": 8.00

```    }

  ],

**Request:**  "customer_name": "ลูกค้า A",

```json  "customer_phone": "0812345678",

{  "notes": "ส่งด่วน"

  "name": "เครื่องดื่ม",}

  "description": "เครื่องดื่มทุกชนิด",```

  "parent_id": null,

  "is_active": true**Response:** `201 Created`

}

```---



**Response:** `201 Created`### 4. Update Order Status

```jsonUpdate the status of an order.

{

  "success": true,**Endpoint:** `PUT /orders/:id/status`

  "message": "Category created successfully",

  "data": {**Headers:**

    "id": 19,- `Authorization: Bearer <token>`

    "name": "เครื่องดื่ม",- `Content-Type: application/json`

    "description": "เครื่องดื่มทุกชนิด",

    "parent_id": null,**Request Body:**

    "is_active": true```json

  }{

}  "status": "accepted",

```  "notes": "เริ่มเตรียมของ"

}

---```



### 4. Update Category**Valid Statuses:**

```http- `created` - สร้างคำสั่งซื้อ

PUT /categories/:id- `accepted` - รับคำสั่งซื้อ

Authorization: Bearer {access_token}- `picking` - กำลังจัดของ

```- `packed` - จัดของเสร็จ

- `completed` - เสร็จสิ้น

### 5. Delete Category- `cancelled` - ยกเลิก (จะคืนสต็อก)

```http

DELETE /categories/:id**Response:** `200 OK`

Authorization: Bearer {access_token}

```---



**Note:** Cannot delete if has products### 5. Get Order Statistics

Get order statistics for reporting.

---

**Endpoint:** `GET /orders/stats`

## 📦 Products

**Headers:** `Authorization: Bearer <token>`

**Base Path:** `/products`  

**Permissions:** All authenticated users (read), Admin/Manager (write)**Required Roles:** `admin`, `manager`



### 1. List Products**Query Parameters:**

```http- `date_from`: Start date (YYYY-MM-DD)

GET /products?page=1&limit=20&category_id=1&search=น้ำ&status=active&sort=name&order=asc- `date_to`: End date (YYYY-MM-DD)

```- `created_by`: Filter by user ID



**Query Parameters:****Response:** `200 OK`

- `page`, `limit` - Pagination```json

- `category_id` - Filter by category{

- `search` - Search by name or SKU  "success": true,

- `status` - `active` | `inactive`  "message": "Order stats retrieved",

- `sort` - `name` | `price` | `stock` | `created_at`  "data": {

- `order` - `asc` | `desc`    "total_orders": 150,

- `low_stock` - `true` (stock < min_stock)    "completed_orders": 120,

    "cancelled_orders": 5,

**Response:** `200 OK`    "total_sales": "45000.00",

```json    "avg_order_value": "375.00"

{  }

  "success": true,}

  "data": [```

    {

      "id": 1,---

      "sku": "PRD001",

      "name": "น้ำดื่ม 600ml",## 📊 Status Codes

      "description": "น้ำดื่มบริสุทธิ์ขนาด 600ml",

      "category": {| Code | Description |

        "id": 1,|------|-------------|

        "name": "อาหาร"| 200 | Success |

      },| 201 | Created |

      "price": 10.00,| 400 | Bad Request |

      "cost": 7.00,| 401 | Unauthorized |

      "stock": 100,| 403 | Forbidden |

      "min_stock": 10,| 404 | Not Found |

      "unit": "ขวด",| 409 | Conflict |

      "status": "active",| 429 | Too Many Requests |

      "image_url": null,| 500 | Internal Server Error |

      "created_at": "2025-10-16T07:29:12.000Z"

    }---

  ],

  "meta": {## 🔒 Rate Limiting

    "page": 1,

    "limit": 20,- **Auth endpoints**: 10 requests per 15 minutes per IP

    "total": 3,- **General API**: 100 requests per 15 minutes per IP

    "totalPages": 1

  }---

}

```## 💡 Examples



---### Complete Order Flow (JavaScript/Axios)



### 2. Get Product```javascript

```http// 1. Login

GET /products/:idconst login = await axios.post('/api/v1/auth/request-login', {

```  phone: '0899999999'

});

**Response:** `200 OK`

```jsonconst auth = await axios.post('/api/v1/auth/login', {

{  phone: '0899999999',

  "success": true,  pin: '123456'

  "data": {});

    "id": 1,

    "sku": "PRD001",const token = auth.data.data.accessToken;

    "name": "น้ำดื่ม 600ml",

    "description": "น้ำดื่มบริสุทธิ์ขนาด 600ml",// 2. Get products

    "category_id": 1,const products = await axios.get('/api/v1/products', {

    "category": {  headers: { Authorization: `Bearer ${token}` }

      "id": 1,});

      "name": "อาหาร"

    },// 3. Create order

    "price": 10.00,const order = await axios.post('/api/v1/orders', {

    "cost": 7.00,  items: [

    "stock": 100,    { product_id: 1, qty: 5 },

    "min_stock": 10,    { product_id: 2, qty: 3 }

    "unit": "ขวด",  ]

    "status": "active",}, {

    "image_url": null,  headers: { Authorization: `Bearer ${token}` }

    "images": [],});

    "created_at": "2025-10-16T07:29:12.000Z",

    "updated_at": "2025-10-16T07:29:12.000Z"// 4. Update order status

  }await axios.put(`/api/v1/orders/${order.data.data.id}/status`, {

}  status: 'completed'

```}, {

  headers: { Authorization: `Bearer ${token}` }

---});

```

### 3. Create Product

```http---

POST /products

Authorization: Bearer {access_token}**For more information, visit the [GitHub Repository](https://github.com/yourrepo/short-pos)**

```

**Request:**
```json
{
  "sku": "PRD004",
  "name": "โค้ก 325ml",
  "description": "โคคาโคล่า",
  "category_id": 1,
  "price": 12.00,
  "cost": 8.00,
  "stock": 50,
  "min_stock": 10,
  "unit": "ขวด",
  "status": "active"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": 4,
    "sku": "PRD004",
    "name": "โค้ก 325ml",
    "price": 12.00,
    "stock": 50
  }
}
```

**Validation:**
- `sku`: required, max 64 chars, unique
- `name`: required, max 255 chars
- `category_id`: required, must exist
- `price`: required, >= 0, max 2 decimals
- `cost`: required, >= 0, <= price
- `stock`: required, >= 0, integer
- `min_stock`: optional, >= 0, integer (default: 0)
- `unit`: optional, max 50 chars (default: 'piece')
- `status`: optional, `active` | `inactive` (default: 'active')

---

### 4. Update Product
```http
PUT /products/:id
Authorization: Bearer {access_token}
```

**Request:**
```json
{
  "price": 15.00,
  "stock": 75,
  "status": "active"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "id": 4,
    "sku": "PRD004",
    "name": "โค้ก 325ml",
    "price": 15.00,
    "stock": 75,
    "status": "active"
  }
}
```

---

### 5. Delete Product
```http
DELETE /products/:id
Authorization: Bearer {access_token}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

**Note:** Cannot delete if used in orders

---

### 6. Update Stock
```http
PUT /products/:id/stock
Authorization: Bearer {access_token}
```

**Request:**
```json
{
  "quantity": 50,
  "type": "in",
  "notes": "รับสินค้าเข้า"
}
```

**Parameters:**
- `quantity`: required, > 0
- `type`: required, `in` | `out` | `adjustment`
- `notes`: optional

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Stock updated successfully",
  "data": {
    "product_id": 1,
    "old_stock": 100,
    "new_stock": 150,
    "movement": {
      "type": "in",
      "quantity": 50
    }
  }
}
```

---

## 🛒 Orders

**Base Path:** `/orders`  
**Permissions:** All authenticated users

### 1. List Orders
```http
GET /orders?page=1&limit=20&status=completed&from=2025-10-01&to=2025-10-16
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `page`, `limit` - Pagination
- `status` - `pending` | `completed` | `cancelled`
- `payment_status` - `pending` | `paid` | `refunded`
- `from`, `to` - Date range (YYYY-MM-DD)
- `customer_phone` - Filter by customer phone

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "order_number": "ORD20251016001",
      "customer_name": "John Doe",
      "customer_phone": "0812345678",
      "subtotal": 100.00,
      "discount": 0.00,
      "tax": 0.00,
      "total_amount": 100.00,
      "payment_method": "cash",
      "payment_status": "paid",
      "status": "completed",
      "items_count": 3,
      "created_by": {
        "id": 1,
        "name": "Admin User"
      },
      "created_at": "2025-10-16T10:30:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 1,
    "totalPages": 1
  }
}
```

---

### 2. Get Order Details
```http
GET /orders/:id
Authorization: Bearer {access_token}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": 1,
    "order_number": "ORD20251016001",
    "customer_name": "John Doe",
    "customer_phone": "0812345678",
    "subtotal": 100.00,
    "discount": 0.00,
    "tax": 0.00,
    "total_amount": 100.00,
    "payment_method": "cash",
    "payment_status": "paid",
    "status": "completed",
    "notes": null,
    "items": [
      {
        "id": 1,
        "product_id": 1,
        "product_name": "น้ำดื่ม 600ml",
        "quantity": 10,
        "unit_price": 10.00,
        "subtotal": 100.00
      }
    ],
    "created_by": {
      "id": 1,
      "name": "Admin User",
      "phone": "0899999999"
    },
    "created_at": "2025-10-16T10:30:00.000Z",
    "updated_at": "2025-10-16T10:30:00.000Z"
  }
}
```

---

### 3. Create Order
```http
POST /orders
Authorization: Bearer {access_token}
```

**Request:**
```json
{
  "customer_name": "John Doe",
  "customer_phone": "0812345678",
  "items": [
    {
      "product_id": 1,
      "quantity": 10
    },
    {
      "product_id": 2,
      "quantity": 5
    }
  ],
  "discount": 0,
  "payment_method": "cash",
  "notes": "ส่งด่วน"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "id": 2,
    "order_number": "ORD20251016002",
    "total_amount": 135.00,
    "status": "pending",
    "payment_status": "pending"
  }
}
```

**Validation:**
- `customer_name`: optional, max 100 chars
- `customer_phone`: optional, 10 digits
- `items`: required, array, min 1 item
  - `product_id`: required, must exist and be active
  - `quantity`: required, > 0, <= available stock
- `discount`: optional, >= 0, <= subtotal (default: 0)
- `payment_method`: required, `cash` | `credit_card` | `qr_code` | `transfer`
- `notes`: optional, text

**Business Logic:**
- Auto-calculate subtotal and total
- Auto-deduct stock
- Auto-create stock movements
- Auto-generate order number
- Emit WebSocket event

---

### 4. Update Order Status
```http
PUT /orders/:id/status
Authorization: Bearer {access_token}
```

**Request:**
```json
{
  "status": "completed"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Order status updated successfully",
  "data": {
    "id": 2,
    "order_number": "ORD20251016002",
    "status": "completed",
    "previous_status": "pending"
  }
}
```

**Valid Status Transitions:**
- `pending` → `completed` | `cancelled`
- `completed` → (no change allowed)
- `cancelled` → (no change allowed, stock restored)

---

### 5. Cancel Order
```http
DELETE /orders/:id
Authorization: Bearer {access_token}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Order cancelled successfully",
  "data": {
    "id": 2,
    "order_number": "ORD20251016002",
    "status": "cancelled",
    "stock_restored": true
  }
}
```

**Note:** Stock is automatically restored when order is cancelled

---

### 6. Get Order Statistics
```http
GET /orders/stats?date_from=2025-10-01&date_to=2025-10-16
Authorization: Bearer {access_token}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "total_orders": 10,
    "total_amount": 5000.00,
    "completed_orders": 8,
    "pending_orders": 1,
    "cancelled_orders": 1,
    "average_order_value": 500.00,
    "top_products": [
      {
        "product_id": 1,
        "product_name": "น้ำดื่ม 600ml",
        "total_quantity": 100,
        "total_amount": 1000.00
      }
    ]
  }
}
```

---

## 📊 Reports

**Base Path:** `/reports`  
**Permissions:** Admin/Manager

### 1. Sales Report
```http
GET /reports/sales?from=2025-10-01&to=2025-10-16&group_by=day
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `from`, `to`: Date range (required)
- `group_by`: `day` | `week` | `month` (default: `day`)
- `user_id`: Filter by user (optional)

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "summary": {
      "total_orders": 50,
      "total_revenue": 25000.00,
      "total_cost": 15000.00,
      "total_profit": 10000.00,
      "average_order_value": 500.00
    },
    "daily": [
      {
        "date": "2025-10-16",
        "orders": 10,
        "revenue": 5000.00,
        "profit": 2000.00
      }
    ]
  }
}
```

---

### 2. Product Report
```http
GET /reports/products?from=2025-10-01&to=2025-10-16&sort=revenue&order=desc
Authorization: Bearer {access_token}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "product_id": 1,
      "sku": "PRD001",
      "name": "น้ำดื่ม 600ml",
      "total_quantity": 500,
      "total_revenue": 5000.00,
      "total_cost": 3500.00,
      "total_profit": 1500.00,
      "orders_count": 50
    }
  ]
}
```

---

### 3. Inventory Report
```http
GET /reports/inventory?low_stock=true
Authorization: Bearer {access_token}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "total_products": 100,
    "total_value": 500000.00,
    "low_stock_count": 5,
    "out_of_stock_count": 2,
    "products": [
      {
        "id": 1,
        "sku": "PRD001",
        "name": "น้ำดื่ม 600ml",
        "stock": 5,
        "min_stock": 10,
        "status": "low_stock",
        "value": 50.00
      }
    ]
  }
}
```

---

### 4. Export Report
```http
GET /reports/export?type=sales&format=csv&from=2025-10-01&to=2025-10-16
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `type`: `sales` | `products` | `inventory`
- `format`: `csv` | `pdf` (CSV ready, PDF coming soon)
- `from`, `to`: Date range

**Response:** `200 OK` (CSV file download)

---

## 📋 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "meta": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "field": "phone",
      "message": "Phone number is required"
    }
  ]
}
```

---

## ❌ Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 400 | Bad Request | Invalid input data |
| 401 | Unauthorized | Missing or invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Duplicate resource (e.g., phone exists) |
| 422 | Unprocessable Entity | Validation failed |
| 423 | Locked | Account locked |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Server error |

---

## 🔐 Rate Limiting

### General API
- **100 requests per 15 minutes** per IP

### Authentication Endpoints
- **10 requests per 15 minutes** per IP
- `/auth/request-login`, `/auth/login`

**Response Headers:**
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1697456789
```

---

## 🔌 WebSocket Events

**URL:** `ws://localhost:5000`

### Client → Server
```javascript
// Join admin room
socket.emit('join:admin')

// Leave admin room  
socket.emit('leave:admin')
```

### Server → Client
```javascript
// New order created
socket.on('order:created', (data) => {
  console.log(data.order)
})

// Order status updated
socket.on('order:updated', (data) => {
  console.log(data.order)
})

// Order cancelled
socket.on('order:cancelled', (data) => {
  console.log(data.order)
})

// Product updated
socket.on('product:updated', (data) => {
  console.log(data.product)
})

// Low stock alert
socket.on('product:low-stock', (data) => {
  console.log(data.product)
})

// General notification
socket.on('notification:new', (data) => {
  console.log(data.message)
})
```

---

## 📚 Code Examples

### JavaScript (Axios)
```javascript
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to requests
api.interceptors.request.use(config => {
  const token = localStorage.getItem('accessToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Login
const login = async (phone, pin) => {
  const { data } = await api.post('/auth/login', { phone, pin })
  localStorage.setItem('accessToken', data.data.accessToken)
  localStorage.setItem('refreshToken', data.data.refreshToken)
  return data.data.user
}

// Get products
const getProducts = async () => {
  const { data } = await api.get('/products')
  return data.data
}

// Create order
const createOrder = async (orderData) => {
  const { data } = await api.post('/orders', orderData)
  return data.data
}
```

---

## 🧪 Testing with cURL

### Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone":"0899999999","pin":"123456"}'
```

### Get Products
```bash
curl -X GET http://localhost:5000/api/v1/products \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Create Order
```bash
curl -X POST http://localhost:5000/api/v1/orders \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "John Doe",
    "items": [{"product_id": 1, "quantity": 10}],
    "payment_method": "cash"
  }'
```

---

## 📖 Additional Resources

- **[README.md](README.md)** - Project overview
- **[DATABASE_ANALYSIS.md](DATABASE_ANALYSIS.md)** - Database schema
- **[SYSTEM_ANALYSIS.md](SYSTEM_ANALYSIS.md)** - System architecture

---

**Version:** 1.0.0  
**Last Updated:** October 16, 2025  
**Maintained by:** Short POS Team
