const { pool } = require('../config/db');

// ========================================
// GET CART
// ========================================
const getCart = async (req, res) => {
    try {
        const { userId } = req.params;

        // Ensure cart exists for user
        await ensureCartExists(userId);

        // Get cart with items
        const [cartRows] = await pool.execute(
            'SELECT id FROM carts WHERE user_id = ?',
            [userId]
        );

        if (cartRows.length === 0) {
            return res.json({ success: true, data: { items: [], userId } });
        }

        const cartId = cartRows[0].id;

        // Get cart items with product details
        const [items] = await pool.execute(
            `SELECT ci.id as cart_item_id, ci.quantity, ci.size, 
              p.id, p.name, p.brand, p.price, p.original_price, p.image, p.images, p.badge
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.cart_id = ?`,
            [cartId]
        );

        const transformedItems = items.map(item => ({
            id: item.id,
            name: item.name,
            brand: item.brand,
            price: parseFloat(item.price),
            originalPrice: item.original_price ? parseFloat(item.original_price) : undefined,
            image: item.image,
            badge: item.badge || undefined,
            quantity: item.quantity,
            size: item.size
        }));

        res.json({
            success: true,
            data: {
                items: transformedItems,
                userId: userId
            }
        });
    } catch (error) {
        console.error('Error fetching cart:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// ADD TO CART
// ========================================
const addToCart = async (req, res) => {
    try {
        const { userId } = req.params;
        const { product, quantity = 1, size = 'M' } = req.body;

        if (!product || !product.id) {
            return res.status(400).json({ success: false, error: 'Product is required' });
        }

        // Ensure cart exists
        const cartId = await ensureCartExists(userId);

        // Check if item already exists in cart with same size
        const [existing] = await pool.execute(
            'SELECT id, quantity FROM cart_items WHERE cart_id = ? AND product_id = ? AND size = ?',
            [cartId, product.id, size]
        );

        if (existing.length > 0) {
            // Update quantity
            await pool.execute(
                'UPDATE cart_items SET quantity = quantity + ? WHERE id = ?',
                [quantity, existing[0].id]
            );
        } else {
            // Insert new item
            await pool.execute(
                'INSERT INTO cart_items (cart_id, product_id, quantity, size) VALUES (?, ?, ?, ?)',
                [cartId, product.id, quantity, size]
            );
        }

        res.json({
            success: true,
            message: 'Item added to cart'
        });
    } catch (error) {
        console.error('Error adding to cart:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// UPDATE CART ITEM QUANTITY
// ========================================
const updateCartItem = async (req, res) => {
    try {
        const { userId, productId } = req.params;
        const { quantity } = req.body;

        if (quantity < 1) {
            return res.status(400).json({ success: false, error: 'Quantity must be at least 1' });
        }

        // Get cart
        const [cartRows] = await pool.execute(
            'SELECT id FROM carts WHERE user_id = ?',
            [userId]
        );

        if (cartRows.length === 0) {
            return res.status(404).json({ success: false, error: 'Cart not found' });
        }

        const cartId = cartRows[0].id;

        // Update item
        const [result] = await pool.execute(
            'UPDATE cart_items SET quantity = ? WHERE cart_id = ? AND product_id = ?',
            [quantity, cartId, productId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, error: 'Item not found in cart' });
        }

        res.json({
            success: true,
            message: 'Cart item updated'
        });
    } catch (error) {
        console.error('Error updating cart item:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// REMOVE FROM CART
// ========================================
const removeFromCart = async (req, res) => {
    try {
        const { userId, productId } = req.params;

        // Get cart
        const [cartRows] = await pool.execute(
            'SELECT id FROM carts WHERE user_id = ?',
            [userId]
        );

        if (cartRows.length === 0) {
            return res.status(404).json({ success: false, error: 'Cart not found' });
        }

        const cartId = cartRows[0].id;

        // Delete item
        const [result] = await pool.execute(
            'DELETE FROM cart_items WHERE cart_id = ? AND product_id = ?',
            [cartId, productId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, error: 'Item not found in cart' });
        }

        res.json({
            success: true,
            message: 'Item removed from cart'
        });
    } catch (error) {
        console.error('Error removing from cart:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// CLEAR CART
// ========================================
const clearCart = async (req, res) => {
    try {
        const { userId } = req.params;

        // Get cart
        const [cartRows] = await pool.execute(
            'SELECT id FROM carts WHERE user_id = ?',
            [userId]
        );

        if (cartRows.length === 0) {
            return res.json({ success: true, message: 'Cart is already empty' });
        }

        const cartId = cartRows[0].id;

        // Delete all items
        await pool.execute('DELETE FROM cart_items WHERE cart_id = ?', [cartId]);

        res.json({
            success: true,
            message: 'Cart cleared'
        });
    } catch (error) {
        console.error('Error clearing cart:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// HELPER: Ensure cart exists for user
// ========================================
const ensureCartExists = async (userId) => {
    const [rows] = await pool.execute(
        'SELECT id FROM carts WHERE user_id = ?',
        [userId]
    );

    if (rows.length === 0) {
        const [result] = await pool.execute(
            'INSERT INTO carts (user_id) VALUES (?)',
            [userId]
        );
        return result.insertId;
    }

    return rows[0].id;
};

module.exports = {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart
};
