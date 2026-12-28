/**
 * Authentication Middleware
 * -------------------------
 * This is a "middleware" - a function that runs BEFORE your route handler.
 * It checks if the user is logged in before allowing them to access protected routes.
 */

const jwt = require('jsonwebtoken');
const { ADMIN_EMAIL } = require('../config/adminConfig');

const protect = async (req, res, next) => {
    let token;

    // Check for token in Authorization header (Bearer token format)
    // OR in x-auth-token header (used by this app)
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1]; // Get token after "Bearer "
    } else if (req.headers['x-auth-token']) {
        token = req.headers['x-auth-token'];
    }

    // If no token found, deny access
    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }

    try {
        // Verify the token is valid and hasn't expired
        // The secret must match what was used to sign it
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret_fallback');

        // For this demo, we only allow "admin" user ID
        if (decoded.id === 'admin') {
            // Attach user info to request so route handlers can use it
            req.user = {
                _id: 'admin',
                name: 'Admin',
                email: ADMIN_EMAIL,
                role: 'admin',
                isAdmin: true
            };
            next(); // Allow them to proceed to the route
        } else {
            res.status(401).json({ message: 'Not authorized, invalid user' });
        }
    } catch (error) {
        console.error('Token verification failed:', error.message);
        res.status(401).json({ message: 'Not authorized, token failed' });
    }
};

module.exports = { protect };