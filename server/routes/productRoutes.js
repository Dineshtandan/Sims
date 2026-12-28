/**
 * Product Routes (Online Shop)
 * ----------------------------
 * Routes for:
 * - GET  /api/products      → Get all products (public)
 * - POST /api/products      → Add a new product (admin only)
 * - PUT  /api/products/:id  → Update a product (admin only)
 * - DELETE /api/products/:id → Remove a product (admin only)
 */

const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect } = require('../middleware/authMiddleware');

// GET /api/products
// Public endpoint - shows the shop catalog to visitors
router.get('/', async (req, res) => {
    try {
        const products = await Product.find({}).sort({ createdAt: -1 });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST /api/products
// Admin endpoint - add a new product to the shop
router.post('/', protect, async (req, res) => {
    const { name, price, description, category, image, whatsappNumber } = req.body;

    try {
        const product = await Product.create({
            name, price, description, category, image, whatsappNumber
        });
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT /api/products/:id
// Admin endpoint - update an existing product
router.put('/:id', protect, async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE /api/products/:id
// Admin endpoint - remove a product from the shop
router.delete('/:id', protect, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        await product.deleteOne();
        res.json({ message: 'Product removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
