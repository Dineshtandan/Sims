/**
 * Availability Routes
 * -------------------
 * Routes for blocking time slots (e.g., vacation, personal time).
 * - GET    /api/availability/blocks        → List all time blocks (admin only)
 * - POST   /api/availability/block         → Create a time block (admin only)
 * - DELETE /api/availability/blocks/:id    → Remove a time block (admin only)
 */

const express = require('express');
const router = express.Router();
const AvailabilityBlock = require('../models/AvailabilityBlock');
const { protect } = require('../middleware/authMiddleware');

// GET /api/availability/blocks
// Admin endpoint - list all scheduled time blocks (so they can be managed)
router.get('/blocks', protect, async (req, res) => {
    try {
        const blocks = await AvailabilityBlock.find({}).sort({ start: 1 });
        res.json(blocks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST /api/availability/block
// Admin endpoint - block off time from being booked
router.post('/block', protect, async (req, res) => {
    const { start, end, reason } = req.body;

    try {
        // Sanity check: end must come after start
        if (new Date(end) <= new Date(start)) {
            return res.status(400).json({ message: 'Block end time must be after the start time.' });
        }

        const block = await AvailabilityBlock.create({
            start, end, reason
        });
        res.status(201).json(block);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE /api/availability/blocks/:id
// Admin endpoint - unblock a period of time
router.delete('/blocks/:id', protect, async (req, res) => {
    try {
        const block = await AvailabilityBlock.findById(req.params.id);
        if (!block) {
            return res.status(404).json({ message: 'Time block not found' });
        }

        await block.deleteOne();
        res.json({ message: 'Time block removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;