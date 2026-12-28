/**
 * Authentication Routes
 * ---------------------
 * Routes for:
 * - POST /api/users/login  → Check admin credentials and issue JWT token
 * - GET  /api/users/profile → Get user info (requires valid token)
 */

const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { ADMIN_EMAIL, ADMIN_PASSWORD } = require('../config/adminConfig');
const { protect } = require('../middleware/authMiddleware');

// POST /api/users/login
// Login endpoint - checks if email/password match admin credentials
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    // Trim whitespace from input (optional but helpful)
    const matchEmail = email?.trim() === ADMIN_EMAIL?.trim();
    const matchPassword = password?.trim() === ADMIN_PASSWORD?.trim();

    if (matchEmail && matchPassword) {
        // ✅ Success! Return user info + JWT token
        res.json({
            _id: 'admin',
            name: 'Admin',
            email: ADMIN_EMAIL,
            role: 'admin',
            // Token expires in 30 days
            token: jwt.sign({ id: 'admin' }, process.env.JWT_SECRET || 'dev_secret_fallback', {
                expiresIn: '30d'
            })
        });
    } else {
        // ❌ Wrong credentials
        res.status(401).json({ message: 'Invalid email or password' });
    }
});

// GET /api/users/profile
// Get user profile (requires valid token)
router.get('/profile', protect, async (req, res) => {
    // If we get here, protect middleware verified the token
    res.json(req.user);
});

module.exports = router;