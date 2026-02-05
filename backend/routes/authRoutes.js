const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/authMiddleware');
const {
    register,
    login,
    getCurrentUser,
    mergeGuestCart,
    updateProfile,
    changePassword
} = require('../controllers/authController');
const { sendTestEmail, verifyEmailConfig } = require('../services/mailService');

// ========================================
// PUBLIC ROUTES (No authentication required)
// ========================================

// POST /api/auth/register - Register new user
router.post('/register', register);

// POST /api/auth/login - Login user
router.post('/login', login);

// ========================================
// PROTECTED ROUTES (Require authentication)
// ========================================

// GET /api/auth/me - Get current user info
router.get('/me', authenticateToken, getCurrentUser);

// POST /api/auth/merge-cart - Merge guest cart to user cart
router.post('/merge-cart', authenticateToken, mergeGuestCart);

// PUT /api/auth/profile - Update user profile
router.put('/profile', authenticateToken, updateProfile);

// PUT /api/auth/password - Change password
router.put('/password', authenticateToken, changePassword);

// ========================================
// EMAIL TEST ROUTES
// ========================================

// POST /api/auth/test-email - Send test email
router.post('/test-email', async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            success: false,
            error: 'Email address is required'
        });
    }

    try {
        const result = await sendTestEmail(email);

        if (result.success) {
            res.json({
                success: true,
                message: `Test email sent to ${email}`,
                messageId: result.messageId
            });
        } else {
            res.status(500).json({
                success: false,
                error: result.error || 'Failed to send test email'
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// GET /api/auth/email-status - Check email configuration
router.get('/email-status', async (req, res) => {
    const isConfigured = await verifyEmailConfig();

    res.json({
        success: true,
        emailConfigured: isConfigured,
        message: isConfigured
            ? 'Email service is configured and ready'
            : 'Email service not configured. Set EMAIL_USER and EMAIL_PASS in .env'
    });
});

module.exports = router;

