const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');
const { sendWelcomeEmail, sendLoginEmail } = require('../services/mailService');

const JWT_SECRET = process.env.JWT_SECRET || 'syra-secret-key-2024';
const JWT_EXPIRES_IN = '7d'; // Token expires in 7 days

// ========================================
// REGISTER NEW USER
// ========================================
const register = async (req, res) => {
    try {
        const { email, password, firstName, lastName } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                error: 'Email and password are required'
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid email format'
            });
        }

        // Check password strength
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                error: 'Password must be at least 6 characters'
            });
        }

        // Check if user already exists
        const [existingUsers] = await pool.execute(
            'SELECT id FROM users WHERE email = ?',
            [email.toLowerCase()]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                success: false,
                error: 'An account with this email already exists'
            });
        }

        // Hash password
        const saltRounds = 10;
        const passwordHash = await bcrypt.hash(password, saltRounds);

        // Create user
        const [result] = await pool.execute(
            'INSERT INTO users (email, password_hash, first_name, last_name) VALUES (?, ?, ?, ?)',
            [email.toLowerCase(), passwordHash, firstName || null, lastName || null]
        );

        const userId = result.insertId;
        const userRole = 'user'; // New users default to 'user' role

        // Generate JWT token with role
        const token = jwt.sign(
            {
                id: userId,
                email: email.toLowerCase(),
                firstName: firstName || null,
                lastName: lastName || null,
                role: userRole
            },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        // Create empty cart and wishlist for user
        await pool.execute('INSERT INTO carts (user_id) VALUES (?)', [userId]);
        await pool.execute('INSERT INTO wishlists (user_id) VALUES (?)', [userId]);

        // Send welcome email (async, non-blocking)
        sendWelcomeEmail(email.toLowerCase(), firstName || null);

        res.status(201).json({
            success: true,
            message: 'Account created successfully',
            data: {
                user: {
                    id: userId,
                    email: email.toLowerCase(),
                    firstName: firstName || null,
                    lastName: lastName || null,
                    role: userRole
                },
                token
            }
        });
    } catch (error) {
        console.error('Error in register:', error);
        res.status(500).json({
            success: false,
            error: 'Registration failed. Please try again.'
        });
    }
};

// ========================================
// LOGIN USER
// ========================================
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                error: 'Email and password are required'
            });
        }

        // Find user
        const [users] = await pool.execute(
            'SELECT * FROM users WHERE email = ?',
            [email.toLowerCase()]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                error: 'Invalid email or password'
            });
        }

        const user = users[0];

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password_hash);
        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                error: 'Invalid email or password'
            });
        }

        // Generate JWT token with role
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                firstName: user.first_name,
                lastName: user.last_name,
                role: user.role || 'user'
            },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        // Send login notification email (async, non-blocking)
        sendLoginEmail(user.email, user.first_name);

        res.json({
            success: true,
            message: 'Login successful',
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                    firstName: user.first_name,
                    lastName: user.last_name,
                    role: user.role || 'user'
                },
                token
            }
        });
    } catch (error) {
        console.error('Error in login:', error);
        res.status(500).json({
            success: false,
            error: 'Login failed. Please try again.'
        });
    }
};

// ========================================
// GET CURRENT USER (Protected)
// ========================================
const getCurrentUser = async (req, res) => {
    try {
        const userId = req.user.id;

        const [users] = await pool.execute(
            'SELECT id, email, first_name, last_name, role, created_at FROM users WHERE id = ?',
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        const user = users[0];

        res.json({
            success: true,
            data: {
                id: user.id,
                email: user.email,
                firstName: user.first_name,
                lastName: user.last_name,
                role: user.role || 'user',
                createdAt: user.created_at
            }
        });
    } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch user data'
        });
    }
};

// ========================================
// MERGE GUEST CART TO USER CART
// Called after login if guest had items in cart
// ========================================
const mergeGuestCart = async (req, res) => {
    try {
        const userId = req.user.id;
        const { guestId } = req.body;

        if (!guestId) {
            return res.status(400).json({
                success: false,
                error: 'Guest ID is required'
            });
        }

        // Get guest cart
        const [guestCartRows] = await pool.execute(
            'SELECT id FROM carts WHERE user_id = ?',
            [guestId]
        );

        if (guestCartRows.length === 0) {
            return res.json({
                success: true,
                message: 'No guest cart to merge'
            });
        }

        const guestCartId = guestCartRows[0].id;

        // Get guest cart items
        const [guestItems] = await pool.execute(
            'SELECT product_id, quantity, size FROM cart_items WHERE cart_id = ?',
            [guestCartId]
        );

        if (guestItems.length === 0) {
            return res.json({
                success: true,
                message: 'No items to merge'
            });
        }

        // Ensure user cart exists
        let [userCartRows] = await pool.execute(
            'SELECT id FROM carts WHERE user_id = ?',
            [userId]
        );

        let userCartId;
        if (userCartRows.length === 0) {
            const [result] = await pool.execute(
                'INSERT INTO carts (user_id) VALUES (?)',
                [userId]
            );
            userCartId = result.insertId;
        } else {
            userCartId = userCartRows[0].id;
        }

        // Merge items
        for (const item of guestItems) {
            // Check if item exists in user cart
            const [existing] = await pool.execute(
                'SELECT id, quantity FROM cart_items WHERE cart_id = ? AND product_id = ? AND size = ?',
                [userCartId, item.product_id, item.size]
            );

            if (existing.length > 0) {
                // Update quantity
                await pool.execute(
                    'UPDATE cart_items SET quantity = quantity + ? WHERE id = ?',
                    [item.quantity, existing[0].id]
                );
            } else {
                // Insert new item
                await pool.execute(
                    'INSERT INTO cart_items (cart_id, product_id, quantity, size) VALUES (?, ?, ?, ?)',
                    [userCartId, item.product_id, item.quantity, item.size]
                );
            }
        }

        // Clear guest cart
        await pool.execute('DELETE FROM cart_items WHERE cart_id = ?', [guestCartId]);
        await pool.execute('DELETE FROM carts WHERE id = ?', [guestCartId]);

        res.json({
            success: true,
            message: `Merged ${guestItems.length} items from guest cart`
        });
    } catch (error) {
        console.error('Error merging cart:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to merge cart'
        });
    }
};

// ========================================
// UPDATE USER PROFILE
// ========================================
const updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { firstName, lastName } = req.body;

        await pool.execute(
            'UPDATE users SET first_name = ?, last_name = ? WHERE id = ?',
            [firstName || null, lastName || null, userId]
        );

        res.json({
            success: true,
            message: 'Profile updated successfully',
            data: {
                firstName: firstName || null,
                lastName: lastName || null
            }
        });
    } catch (error) {
        console.error('Error updating profile:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to update profile'
        });
    }
};

// ========================================
// CHANGE PASSWORD
// ========================================
const changePassword = async (req, res) => {
    try {
        const userId = req.user.id;
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                error: 'Current and new passwords are required'
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                error: 'New password must be at least 6 characters'
            });
        }

        // Get current user
        const [users] = await pool.execute(
            'SELECT password_hash FROM users WHERE id = ?',
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        // Verify current password
        const isValid = await bcrypt.compare(currentPassword, users[0].password_hash);
        if (!isValid) {
            return res.status(401).json({
                success: false,
                error: 'Current password is incorrect'
            });
        }

        // Hash new password
        const newHash = await bcrypt.hash(newPassword, 10);

        // Update password
        await pool.execute(
            'UPDATE users SET password_hash = ? WHERE id = ?',
            [newHash, userId]
        );

        res.json({
            success: true,
            message: 'Password changed successfully'
        });
    } catch (error) {
        console.error('Error changing password:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to change password'
        });
    }
};

module.exports = {
    register,
    login,
    getCurrentUser,
    mergeGuestCart,
    updateProfile,
    changePassword
};
