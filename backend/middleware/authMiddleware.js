const jwt = require('jsonwebtoken');

// ========================================
// AUTH MIDDLEWARE - Verify JWT Token
// ========================================

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({
            success: false,
            error: 'Access denied. No token provided.'
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'syra-secret-key-2024');
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({
            success: false,
            error: 'Invalid or expired token.'
        });
    }
};

// ========================================
// OPTIONAL AUTH - Attaches user if token exists, but doesn't block
// ========================================
const optionalAuth = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'syra-secret-key-2024');
            req.user = decoded;
        } catch (error) {
            // Token invalid, but continue without user
            req.user = null;
        }
    } else {
        req.user = null;
    }
    next();
};

// ========================================
// VERIFY USER OWNERSHIP - Ensure user can only access their own data
// ========================================
const verifyOwnership = (req, res, next) => {
    const { userId } = req.params;

    // If authenticated, verify the userId matches the token
    if (req.user && req.user.id.toString() !== userId.toString()) {
        // Allow if userId is a guest ID (starts with 'guest_')
        if (!userId.startsWith('guest_')) {
            return res.status(403).json({
                success: false,
                error: 'Access denied. You can only access your own data.'
            });
        }
    }
    next();
};

// ========================================
// ADMIN ONLY - Verify user is an admin
// ========================================
const adminOnly = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            error: 'Access denied. Authentication required.'
        });
    }

    if (req.user.role !== 'admin') {
        return res.status(403).json({
            success: false,
            error: 'Access denied. Admin privileges required.'
        });
    }

    next();
};

module.exports = {
    authenticateToken,
    optionalAuth,
    verifyOwnership,
    adminOnly
};
