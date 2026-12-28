/**
 * Training Session Routes (Masterclasses)
 * ---------------------------------------
 * Routes for:
 * - GET  /api/training-sessions → Get all classes (public)
 * - POST /api/training-sessions → Schedule a new class (admin only)
 * - DELETE /api/training-sessions/:id → Cancel a class (admin only)
 */

const express = require('express');
const router = express.Router();
const TrainingSession = require('../models/TrainingSession');
const { protect } = require('../middleware/authMiddleware');

// GET /api/training-sessions
// Public endpoint - shows all upcoming masterclasses
router.get('/', async (req, res) => {
    try {
        // Sort by date (earliest first)
        const sessions = await TrainingSession.find({}).sort({ date: 1 });
        res.json(sessions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST /api/training-sessions
// Admin endpoint - schedule a new academy class
router.post('/', protect, async (req, res) => {
    const { title, date, price, duration, capacity } = req.body;

    try {
        const session = await TrainingSession.create({
            title, date, price, duration, capacity
        });
        res.status(201).json(session);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE /api/training-sessions/:id
// Admin endpoint - cancel a scheduled class
router.delete('/:id', protect, async (req, res) => {
    try {
        const session = await TrainingSession.findById(req.params.id);
        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        await session.deleteOne();
        res.json({ message: 'Session removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;