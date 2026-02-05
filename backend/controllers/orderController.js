const { pool } = require('../config/db');

// Generate unique order number
const generateOrderNumber = () => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `SYRA-${timestamp}-${random}`;
};

// Initialize checkout - Get cart summary for authenticated user
exports.initializeCheckout = async (req, res) => {
    const userId = req.user.id;

    try {
        // Get user's cart
        const [carts] = await pool.execute(
            'SELECT id FROM carts WHERE user_id = ?',
            [userId.toString()]
        );

        if (carts.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Cart is empty'
            });
        }

        const cartId = carts[0].id;

        // Get cart items with product details
        const [cartItems] = await pool.execute(`
            SELECT ci.id, ci.product_id, ci.quantity, ci.size, 
                   p.name, p.price, p.image, p.description
            FROM cart_items ci 
            JOIN products p ON ci.product_id = p.id 
            WHERE ci.cart_id = ?
        `, [cartId]);

        if (cartItems.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Cart is empty'
            });
        }

        // Calculate totals
        const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shippingCost = subtotal > 500 ? 0 : 25;
        const tax = 0; // Can be calculated based on region
        const total = subtotal + shippingCost + tax;

        res.json({
            success: true,
            data: {
                items: cartItems.map(item => ({
                    id: item.id,
                    product_id: item.product_id,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                    quantity: item.quantity,
                    size: item.size || 'M'
                })),
                summary: {
                    itemCount: cartItems.length,
                    subtotal,
                    shippingCost,
                    tax,
                    total
                }
            }
        });

    } catch (error) {
        console.error('Initialize checkout error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to initialize checkout'
        });
    }
};

// Create order from cart
exports.createOrder = async (req, res) => {
    const userId = req.user.id;
    const { shippingAddress, paymentMethod = 'cod', notes = '' } = req.body;

    // Validate shipping address
    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.phone ||
        !shippingAddress.email || !shippingAddress.addressLine1 ||
        !shippingAddress.city || !shippingAddress.state || !shippingAddress.postalCode) {
        return res.status(400).json({
            success: false,
            error: 'Complete shipping address is required'
        });
    }

    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        // Get user's cart
        const [carts] = await connection.execute(
            'SELECT id FROM carts WHERE user_id = ?',
            [userId.toString()]
        );

        if (carts.length === 0) {
            await connection.rollback();
            return res.status(400).json({
                success: false,
                error: 'Cart is empty'
            });
        }

        const cartId = carts[0].id;

        // Get cart items with product details
        const [cartItems] = await connection.execute(`
      SELECT ci.*, p.name, p.price, p.image 
      FROM cart_items ci 
      JOIN products p ON ci.product_id = p.id 
      WHERE ci.cart_id = ?
    `, [cartId]);

        if (cartItems.length === 0) {
            await connection.rollback();
            return res.status(400).json({
                success: false,
                error: 'Cart is empty'
            });
        }

        // Calculate totals
        const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shippingCost = subtotal > 500 ? 0 : 25;
        const total = subtotal + shippingCost;

        // Generate order number
        const orderNumber = generateOrderNumber();

        // Create order
        const [orderResult] = await connection.execute(`
      INSERT INTO orders (
        user_id, order_number, status, subtotal, shipping_cost, total,
        shipping_full_name, shipping_phone, shipping_email,
        shipping_address_line1, shipping_address_line2,
        shipping_city, shipping_state, shipping_postal_code, shipping_country,
        payment_method, payment_status, notes
      ) VALUES (?, ?, 'pending', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)
    `, [
            userId,
            orderNumber,
            subtotal,
            shippingCost,
            total,
            shippingAddress.fullName,
            shippingAddress.phone,
            shippingAddress.email,
            shippingAddress.addressLine1,
            shippingAddress.addressLine2 || null,
            shippingAddress.city,
            shippingAddress.state,
            shippingAddress.postalCode,
            shippingAddress.country || 'India',
            paymentMethod,
            notes
        ]);

        const orderId = orderResult.insertId;

        // Create order items
        for (const item of cartItems) {
            await connection.execute(`
        INSERT INTO order_items (order_id, product_id, product_name, product_image, quantity, size, price, subtotal)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `, [
                orderId,
                item.product_id,
                item.name,
                item.image,
                item.quantity,
                item.size || 'M',
                item.price,
                item.price * item.quantity
            ]);
        }

        // Add initial status history
        await connection.execute(
            'INSERT INTO order_status_history (order_id, status, message) VALUES (?, ?, ?)',
            [orderId, 'pending', 'Order placed successfully']
        );

        // Clear the cart
        await connection.execute('DELETE FROM cart_items WHERE cart_id = ?', [cartId]);

        await connection.commit();

        res.status(201).json({
            success: true,
            message: 'Order placed successfully',
            data: {
                orderId,
                orderNumber,
                total,
                itemCount: cartItems.length
            }
        });

    } catch (error) {
        await connection.rollback();
        console.error('Create order error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to create order'
        });
    } finally {
        connection.release();
    }
};

// Get user's orders
exports.getUserOrders = async (req, res) => {
    const userId = req.user.id;
    const { status, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    try {
        let query = `
      SELECT o.*, 
        (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
      FROM orders o 
      WHERE o.user_id = ?
    `;
        const params = [userId];

        if (status && status !== 'all') {
            query += ' AND o.status = ?';
            params.push(status);
        }

        query += ' ORDER BY o.created_at DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), parseInt(offset));

        const [orders] = await pool.execute(query, params);

        // Get total count
        let countQuery = 'SELECT COUNT(*) as total FROM orders WHERE user_id = ?';
        const countParams = [userId];
        if (status && status !== 'all') {
            countQuery += ' AND status = ?';
            countParams.push(status);
        }
        const [countResult] = await pool.execute(countQuery, countParams);

        res.json({
            success: true,
            data: {
                orders,
                pagination: {
                    page: parseInt(page),
                    limit: parseInt(limit),
                    total: countResult[0].total,
                    pages: Math.ceil(countResult[0].total / limit)
                }
            }
        });

    } catch (error) {
        console.error('Get orders error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch orders'
        });
    }
};

// Get single order by ID or order number
exports.getOrderById = async (req, res) => {
    const userId = req.user.id;
    const { id } = req.params;

    try {
        // Check if id is a number or order number string
        const isNumeric = /^\d+$/.test(id);
        const whereClause = isNumeric ? 'o.id = ?' : 'o.order_number = ?';

        const [orders] = await pool.execute(`
      SELECT o.* FROM orders o WHERE ${whereClause} AND o.user_id = ?
    `, [id, userId]);

        if (orders.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Order not found'
            });
        }

        const order = orders[0];

        // Get order items
        const [items] = await pool.execute(`
      SELECT * FROM order_items WHERE order_id = ?
    `, [order.id]);

        // Get status history
        const [statusHistory] = await pool.execute(`
      SELECT * FROM order_status_history WHERE order_id = ? ORDER BY created_at ASC
    `, [order.id]);

        res.json({
            success: true,
            data: {
                ...order,
                items,
                statusHistory
            }
        });

    } catch (error) {
        console.error('Get order error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch order'
        });
    }
};

// Cancel order
exports.cancelOrder = async (req, res) => {
    const userId = req.user.id;
    const { id } = req.params;
    const { reason = 'Cancelled by user' } = req.body;

    try {
        // Get order
        const [orders] = await pool.execute(
            'SELECT * FROM orders WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (orders.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Order not found'
            });
        }

        const order = orders[0];

        // Check if order can be cancelled
        if (['shipped', 'delivered', 'cancelled'].includes(order.status)) {
            return res.status(400).json({
                success: false,
                error: `Cannot cancel order with status: ${order.status}`
            });
        }

        // Update order status
        await pool.execute(
            'UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ?',
            ['cancelled', id]
        );

        // Add to status history
        await pool.execute(
            'INSERT INTO order_status_history (order_id, status, message) VALUES (?, ?, ?)',
            [id, 'cancelled', reason]
        );

        res.json({
            success: true,
            message: 'Order cancelled successfully'
        });

    } catch (error) {
        console.error('Cancel order error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to cancel order'
        });
    }
};

// Update order status (for admin/internal use)
exports.updateOrderStatus = async (req, res) => {
    const { id } = req.params;
    const { status, message = '' } = req.body;

    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            error: 'Invalid status'
        });
    }

    try {
        await pool.execute(
            'UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ?',
            [status, id]
        );

        await pool.execute(
            'INSERT INTO order_status_history (order_id, status, message) VALUES (?, ?, ?)',
            [id, status, message || `Status updated to ${status}`]
        );

        res.json({
            success: true,
            message: 'Order status updated'
        });

    } catch (error) {
        console.error('Update order status error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to update order status'
        });
    }
};
