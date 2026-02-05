const express = require('express');
const router = express.Router();
const {
    getWishlist,
    addToWishlist,
    removeFromWishlist
} = require('../controllers/wishlistController');

// GET /api/wishlist/:userId - Get user's wishlist
router.get('/:userId', getWishlist);

// POST /api/wishlist/:userId/add - Add item to wishlist
router.post('/:userId/add', addToWishlist);

// DELETE /api/wishlist/:userId/items/:productId - Remove item from wishlist
router.delete('/:userId/items/:productId', removeFromWishlist);

module.exports = router;
