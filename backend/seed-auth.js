/**
 * SYRA Auth Seeder
 * Creates test users with proper bcrypt password hashes
 * Run with: node seed-auth.js
 */

const bcrypt = require('bcryptjs');
const { pool } = require('./config/db');

async function seedAuthData() {
    console.log('🌱 Seeding authentication test data...\n');

    try {
        // Create test user: test@syra.com / password123
        const password1 = 'password123';
        const hash1 = await bcrypt.hash(password1, 10);

        console.log('Creating test@syra.com...');
        await pool.execute(
            `INSERT INTO users (email, password_hash, first_name, last_name) 
             VALUES (?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)`,
            ['test@syra.com', hash1, 'Test', 'User']
        );

        // Get user ID
        const [users] = await pool.execute(
            'SELECT id FROM users WHERE email = ?',
            ['test@syra.com']
        );
        const userId = users[0].id;

        // Create cart for user
        await pool.execute(
            'INSERT INTO carts (user_id) VALUES (?) ON DUPLICATE KEY UPDATE user_id = user_id',
            [userId]
        );

        // Get cart ID
        const [carts] = await pool.execute(
            'SELECT id FROM carts WHERE user_id = ?',
            [userId]
        );
        const cartId = carts[0].id;

        // Clear existing cart items
        await pool.execute('DELETE FROM cart_items WHERE cart_id = ?', [cartId]);

        // Add 3 products to cart
        console.log('Adding products to cart...');

        // Get first 3 products
        const [products] = await pool.execute(
            'SELECT id FROM products ORDER BY id LIMIT 3'
        );

        if (products.length >= 3) {
            await pool.execute(
                'INSERT INTO cart_items (cart_id, product_id, quantity, size) VALUES (?, ?, ?, ?)',
                [cartId, products[0].id, 2, 'L']
            );
            await pool.execute(
                'INSERT INTO cart_items (cart_id, product_id, quantity, size) VALUES (?, ?, ?, ?)',
                [cartId, products[1].id, 1, 'M']
            );
            await pool.execute(
                'INSERT INTO cart_items (cart_id, product_id, quantity, size) VALUES (?, ?, ?, ?)',
                [cartId, products[2].id, 1, 'XL']
            );
        }

        // Create wishlist for user
        await pool.execute(
            'INSERT INTO wishlists (user_id) VALUES (?) ON DUPLICATE KEY UPDATE user_id = user_id',
            [userId]
        );

        // Get wishlist ID
        const [wishlists] = await pool.execute(
            'SELECT id FROM wishlists WHERE user_id = ?',
            [userId]
        );
        const wishlistId = wishlists[0].id;

        // Clear existing wishlist items
        await pool.execute('DELETE FROM wishlist_items WHERE wishlist_id = ?', [wishlistId]);

        // Add 2 products to wishlist
        console.log('Adding products to wishlist...');
        if (products.length >= 2) {
            await pool.execute(
                'INSERT INTO wishlist_items (wishlist_id, product_id) VALUES (?, ?)',
                [wishlistId, products[1].id]
            );
        }

        // Get more products for wishlist variety
        const [moreProducts] = await pool.execute(
            'SELECT id FROM products WHERE id > 5 ORDER BY id LIMIT 1'
        );
        if (moreProducts.length > 0) {
            await pool.execute(
                'INSERT INTO wishlist_items (wishlist_id, product_id) VALUES (?, ?)',
                [wishlistId, moreProducts[0].id]
            );
        }

        // Create demo user: demo@test.com / demo123
        const password2 = 'demo123';
        const hash2 = await bcrypt.hash(password2, 10);

        console.log('Creating demo@test.com...');
        await pool.execute(
            `INSERT INTO users (email, password_hash, first_name, last_name) 
             VALUES (?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)`,
            ['demo@test.com', hash2, 'Demo', 'Account']
        );

        // Verification
        console.log('\n✅ Auth seeding complete!\n');
        console.log('📧 Test Accounts Created:');
        console.log('   1. test@syra.com / password123');
        console.log('   2. demo@test.com / demo123\n');

        // Show cart contents
        const [cartItems] = await pool.execute(
            `SELECT p.name, ci.quantity, ci.size, p.price 
             FROM cart_items ci 
             JOIN products p ON ci.product_id = p.id 
             WHERE ci.cart_id = ?`,
            [cartId]
        );

        console.log('🛒 test@syra.com Cart Contents:');
        cartItems.forEach(item => {
            console.log(`   - ${item.name} (${item.size}) x${item.quantity} - ₹${item.price}`);
        });

        console.log('');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding auth data:', error.message);
        process.exit(1);
    }
}

seedAuthData();
