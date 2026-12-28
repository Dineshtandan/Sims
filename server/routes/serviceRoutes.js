/**
 * Service Routes (Makeup Services)
 * --------------------------------
 * Routes for:
 * - GET  /api/services      → Get all services (public)
 * - POST /api/services      → Add new service (admin only)
 * - DELETE /api/services/:id → Delete a service (admin only)
 */

const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const { protect } = require('../middleware/authMiddleware');

// GET /api/services
// Public endpoint - shows all available services to visitors
router.get('/', async (req, res) => {
    try {
        const services = await Service.find({});
        res.json(services);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST /api/services
// Admin endpoint - add a new makeup service
router.post('/', protect, async (req, res) => {
    const { name, price, description, image } = req.body;

    try {
        const service = await Service.create({
            name, price, description, image
        });
        res.status(201).json(service);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE /api/services/:id
// Admin endpoint - remove a service
router.delete('/:id', protect, async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);
        if (!service) {
            return res.status(404).json({ message: 'Service not found' });
        }

        await service.deleteOne();
        res.json({ message: 'Service removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;