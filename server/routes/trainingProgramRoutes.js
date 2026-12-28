/**
 * Training Program Routes (Year-Round Open Enrollment)
 * ----------------------------------------------------
 * Routes for:
 * - GET    /api/training-programs         → All year-round programs (public)
 * - POST   /api/training-programs        → Add a program (admin only)
 * - PUT    /api/training-programs/:id    → Update a program (admin only)
 * - DELETE /api/training-programs/:id     → Remove a program (admin only)
 */

const express = require('express');
const router = express.Router();
const TrainingProgram = require('../models/TrainingProgram');
const { protect } = require('../middleware/authMiddleware');

// GET /api/training-programs
// Public endpoint - standing courses always available for booking
router.get('/', async (req, res) => {
    try {
        const programs = await TrainingProgram.find({});
        res.json(programs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST /api/training-programs
// Admin endpoint - add a new year-round program
router.post('/', protect, async (req, res) => {
    const { title, price, description, image, duration } = req.body;

    try {
        const program = await TrainingProgram.create({
            title, price, description, image, duration
        });
        res.status(201).json(program);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT /api/training-programs/:id
// Admin endpoint - update a program (price, description, etc.)
router.put('/:id', protect, async (req, res) => {
    try {
        const program = await TrainingProgram.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!program) {
            return res.status(404).json({ message: 'Program not found' });
        }
        res.json(program);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE /api/training-programs/:id
// Admin endpoint - retire a program
router.delete('/:id', protect, async (req, res) => {
    try {
        const program = await TrainingProgram.findById(req.params.id);
        if (!program) {
            return res.status(404).json({ message: 'Program not found' });
        }

        await program.deleteOne();
        res.json({ message: 'Program removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
