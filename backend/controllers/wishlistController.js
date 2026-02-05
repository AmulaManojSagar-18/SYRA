const { pool } = require('../config/db');

// ========================================
// GET WISHLIST
// ========================================
const getWishlist = async (req, res) => {
    try {
        const { userId } = req.params;

        // Ensure wishlist exists for user
        await ensureWishlistExists(userId);

        // Get wishlist
        const [wishlistRows] = await pool.execute(
            'SELECT id FROM wishlists WHERE user_id = ?',
            [userId]
        );

        if (wishlistRows.length === 0) {
            return res.json({ success: true, data: { items: [], userId } });
        }

        const wishlistId = wishlistRows[0].id;

        // Get wishlist items with product details
        const [items] = await pool.execute(
            `SELECT p.id, p.name, p.brand, p.price, p.original_price, p.image, p.images, 
              p.badge, p.color, p.sizes, p.description, p.details, p.coins
       FROM wishlist_items wi
       JOIN products p ON wi.product_id = p.id
       WHERE wi.wishlist_id = ?`,
            [wishlistId]
        );

        const transformedItems = items.map(item => ({
            id: item.id,
            name: item.name,
            brand: item.brand,
            price: parseFloat(item.price),
            originalPrice: item.original_price ? parseFloat(item.original_price) : undefined,
            image: item.image,
            images: parseJSON(item.images) || [item.image],
            badge: item.badge || undefined,
            color: item.color || undefined,
            sizes: parseJSON(item.sizes) || ['S', 'M', 'L', 'XL'],
            description: item.description || undefined,
            details: parseJSON(item.details) || undefined,
            coins: item.coins || 0
        }));

        res.json({
            success: true,
            data: {
                items: transformedItems,
                userId: userId
            }
        });
    } catch (error) {
        console.error('Error fetching wishlist:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// ADD TO WISHLIST
// ========================================
const addToWishlist = async (req, res) => {
    try {
        const { userId } = req.params;
        const { product } = req.body;

        if (!product || !product.id) {
            return res.status(400).json({ success: false, error: 'Product is required' });
        }

        // Ensure wishlist exists
        const wishlistId = await ensureWishlistExists(userId);

        // Check if already in wishlist
        const [existing] = await pool.execute(
            'SELECT id FROM wishlist_items WHERE wishlist_id = ? AND product_id = ?',
            [wishlistId, product.id]
        );

        if (existing.length > 0) {
            return res.json({
                success: true,
                message: 'Item already in wishlist'
            });
        }

        // Insert item
        await pool.execute(
            'INSERT INTO wishlist_items (wishlist_id, product_id) VALUES (?, ?)',
            [wishlistId, product.id]
        );

        res.json({
            success: true,
            message: 'Item added to wishlist'
        });
    } catch (error) {
        console.error('Error adding to wishlist:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// REMOVE FROM WISHLIST
// ========================================
const removeFromWishlist = async (req, res) => {
    try {
        const { userId, productId } = req.params;

        // Get wishlist
        const [wishlistRows] = await pool.execute(
            'SELECT id FROM wishlists WHERE user_id = ?',
            [userId]
        );

        if (wishlistRows.length === 0) {
            return res.status(404).json({ success: false, error: 'Wishlist not found' });
        }

        const wishlistId = wishlistRows[0].id;

        // Delete item
        const [result] = await pool.execute(
            'DELETE FROM wishlist_items WHERE wishlist_id = ? AND product_id = ?',
            [wishlistId, productId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, error: 'Item not found in wishlist' });
        }

        res.json({
            success: true,
            message: 'Item removed from wishlist'
        });
    } catch (error) {
        console.error('Error removing from wishlist:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// HELPER: Ensure wishlist exists for user
// ========================================
const ensureWishlistExists = async (userId) => {
    const [rows] = await pool.execute(
        'SELECT id FROM wishlists WHERE user_id = ?',
        [userId]
    );

    if (rows.length === 0) {
        const [result] = await pool.execute(
            'INSERT INTO wishlists (user_id) VALUES (?)',
            [userId]
        );
        return result.insertId;
    }

    return rows[0].id;
};

// Helper to safely parse JSON
const parseJSON = (value) => {
    if (!value) return null;
    if (typeof value === 'object') return value;
    try {
        return JSON.parse(value);
    } catch {
        return null;
    }
};

module.exports = {
    getWishlist,
    addToWishlist,
    removeFromWishlist
};
