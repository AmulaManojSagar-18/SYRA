# SYRA Backend API

Node.js/Express backend for the SYRA E-Commerce frontend.

## Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Setup MySQL Database
Make sure MySQL is running, then execute the schema:
```bash
mysql -u root -p < models/schema.sql
```

Or open MySQL Workbench and run `models/schema.sql`.

### 3. Configure Environment
Edit `.env` file with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=syra_db
PORT=5000
```

### 4. Start the Server
```bash
# Development mode (with hot reload)
npm run dev

# Production mode
npm start
```

Server runs at: `http://localhost:5000/api`

## API Endpoints

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List all products |
| GET | `/api/products/:id` | Get product by ID |
| GET | `/api/products/search?query=` | Search products |
| GET | `/api/products/collection/:collection` | Filter by collection |

### Cart
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cart/:userId` | Get user's cart |
| POST | `/api/cart/:userId/add` | Add to cart |
| PUT | `/api/cart/:userId/items/:productId` | Update quantity |
| DELETE | `/api/cart/:userId/items/:productId` | Remove item |
| DELETE | `/api/cart/:userId` | Clear cart |

### Wishlist
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/wishlist/:userId` | Get wishlist |
| POST | `/api/wishlist/:userId/add` | Add to wishlist |
| DELETE | `/api/wishlist/:userId/items/:productId` | Remove from wishlist |

## Testing with Postman

Import `postman/syra-api-collection.json` into Postman for pre-configured API testing.

## Project Structure
```
backend/
├── server.js           # Express entry point
├── package.json
├── .env               # Environment variables
├── config/
│   └── db.js          # MySQL connection
├── models/
│   └── schema.sql     # Database schema + sample data
├── routes/
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   └── wishlistRoutes.js
├── controllers/
│   ├── productController.js
│   ├── cartController.js
│   └── wishlistController.js
└── postman/
    └── syra-api-collection.json
```
