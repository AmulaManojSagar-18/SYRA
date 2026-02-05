const express = require('express');
const router = express.Router();
const {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart
} = require('../controllers/cartController');

// GET /api/cart/:userId - Get user's cart
router.get('/:userId', getCart);

// POST /api/cart/:userId/add - Add item to cart
router.post('/:userId/add', addToCart);

// PUT /api/cart/:userId/items/:productId - Update item quantity
router.put('/:userId/items/:productId', updateCartItem);

// DELETE /api/cart/:userId/items/:productId - Remove item from cart
router.delete('/:userId/items/:productId', removeFromCart);

// DELETE /api/cart/:userId - Clear entire cart
router.delete('/:userId', clearCart);

module.exports = router;
