/**
 * Training Offer Routes (Special Promos)
 * --------------------------------------
 * Routes for:
 * - GET  /api/training-offers        → All offers (admin)
 * - GET  /api/training-offers/active → Only currently live offers (public)
 * - POST /api/training-offers        → Create an offer (admin only)
 * - DELETE /api/training-offers/:id  → Remove an offer (admin only)
 *
 * An offer is "live" when: startDate <= now <= endDate
 */

const express = require('express');
const router = express.Router();
const TrainingOffer = require('../models/TrainingOffer');
const { protect } = require('../middleware/authMiddleware');

// GET /api/training-offers
// Admin endpoint - full list (including expired, so they can be cleaned up)
router.get('/', protect, async (req, res) => {
    try {
        const offers = await TrainingOffer.find({}).sort({ startDate: 1 });
        res.json(offers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET /api/training-offers/active
// Public endpoint - only offers inside their date window
router.get('/active', async (req, res) => {
    try {
        const offers = await TrainingOffer.findActive();
        res.json(offers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST /api/training-offers
// Admin endpoint - create a new special offer (e.g. festival week promo)
router.post('/', protect, async (req, res) => {
    const { title, discountPercent, appliesTo, startDate, endDate } = req.body;

    try {
        // Sanity check: end must come after start
        if (new Date(endDate) <= new Date(startDate)) {
            return res.status(400).json({ message: 'Offer end date must be after the start date.' });
        }

        const offer = await TrainingOffer.create({
            title, discountPercent, appliesTo, startDate, endDate
        });
        res.status(201).json(offer);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE /api/training-offers/:id
// Admin endpoint - cancel/remove an offer
router.delete('/:id', protect, async (req, res) => {
    try {
        const offer = await TrainingOffer.findById(req.params.id);
        if (!offer) {
            return res.status(404).json({ message: 'Offer not found' });
        }

        await offer.deleteOne();
        res.json({ message: 'Offer removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
