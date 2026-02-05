const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection } = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ========================================
// MIDDLEWARE
// ========================================

// CORS Configuration - Allow frontend origins
app.use(cors({
    origin: [
        'http://localhost:5173',  // Vite default
        'http://localhost:8080',  // Lovable default
        'http://localhost:8081',  // Alternative port
        'http://localhost:3000',  // Common dev port
        'http://127.0.0.1:5173',
        'http://127.0.0.1:8080'
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));

// Parse JSON bodies
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} | ${req.method} ${req.path}`);
    next();
});

// ========================================
// ROUTES
// ========================================

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'SYRA Backend API is running',
        timestamp: new Date().toISOString()
    });
});

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint not found'
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).json({
        success: false,
        error: 'Internal server error',
        message: err.message
    });
});

// ========================================
// START SERVER
// ========================================

app.listen(PORT, async () => {
    console.log('================================================');
    console.log(`🚀 SYRA Backend Server running on port ${PORT}`);
    console.log(`📍 API Base URL: http://localhost:${PORT}/api`);
    console.log('================================================');

    // Test database connection
    await testConnection();

    // Check email configuration
    const { verifyEmailConfig } = require('./services/mailService');
    const emailOk = await verifyEmailConfig();

    console.log('');
    console.log('Available Routes:');
    console.log('  GET    /api/health');
    console.log('');
    console.log('  🔐 Auth:');
    console.log('  POST   /api/auth/register');
    console.log('  POST   /api/auth/login');
    console.log('  GET    /api/auth/me');
    console.log('  POST   /api/auth/merge-cart');
    console.log('  POST   /api/auth/test-email');
    console.log('  GET    /api/auth/email-status');
    console.log('');
    console.log('  📦 Products:');
    console.log('  GET    /api/products');
    console.log('  GET    /api/products/:id');
    console.log('  GET    /api/products/search?query=');
    console.log('  GET    /api/products/trending');
    console.log('  GET    /api/products/featured');
    console.log('  GET    /api/products/gallery');
    console.log('  GET    /api/products/mode');
    console.log('');
    console.log('  🛒 Cart:');
    console.log('  GET    /api/cart/:userId');
    console.log('  POST   /api/cart/:userId/add');
    console.log('  PUT    /api/cart/:userId/items/:productId');
    console.log('  DELETE /api/cart/:userId/items/:productId');
    console.log('');
    console.log('  ❤️  Wishlist:');
    console.log('  GET    /api/wishlist/:userId');
    console.log('  POST   /api/wishlist/:userId/add');
    console.log('  DELETE /api/wishlist/:userId/items/:productId');
    console.log('');
    console.log('  📄 Orders:');
    console.log('  POST   /api/orders');
    console.log('  GET    /api/orders');
    console.log('  GET    /api/orders/:id');
    console.log('  PUT    /api/orders/:id/cancel');
    console.log('================================================');
});

