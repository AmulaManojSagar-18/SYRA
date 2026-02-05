const express = require('express');
const router = express.Router();
const {
    getAllProducts,
    getProductById,
    searchProducts,
    getProductsByCollection,
    getTrendingProducts,
    getFeaturedProducts,
    getNewArrivals,
    getProductsByGenderAndCategory,
    getProductsByMode,
    addProduct
} = require('../controllers/productController');
const { authenticateToken, adminOnly } = require('../middleware/authMiddleware');

// GET /api/products - Get all products
router.get('/', getAllProducts);

// GET /api/products/trending - Get trending products (for carousel)
router.get('/trending', getTrendingProducts);

// GET /api/products/featured - Get featured products (for bento grid)
router.get('/featured', getFeaturedProducts);

// GET /api/products/new-arrivals - Get new arrivals
router.get('/new-arrivals', getNewArrivals);

// GET /api/products/gallery?gender=Men&category=Hoodies - Get products by gender and category
router.get('/gallery', getProductsByGenderAndCategory);

// GET /api/products/mode?mode=essentials&gender=Men - Get products by mode (Match the Mode feature)
router.get('/mode', getProductsByMode);

// GET /api/products/search?query= - Search products
router.get('/search', searchProducts);

// GET /api/products/collection/:collection - Get products by collection
router.get('/collection/:collection', getProductsByCollection);

// POST /api/products/add - Add new product (Admin only)
router.post('/add', authenticateToken, adminOnly, addProduct);

// GET /api/products/:id - Get product by ID
router.get('/:id', getProductById);

module.exports = router;

