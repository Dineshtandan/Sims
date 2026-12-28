/**
 * Product Model (Database Schema)
 * -------------------------------
 * Each Product is a physical makeup product sold by the studio
 * (shown on the online shop page, ordered via WhatsApp — no online checkout).
 */

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    // Display name of the product
    name: {
        type: String,
        required: [true, 'Please add a product name'],
        trim: true
    },

    // Price of the product (in dollars)
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },

    // Short description / what's included
    description: {
        type: String,
        default: ''
    },

    // Optional category label (e.g. "Brushes", "Palettes", "Lash Kits")
    category: {
        type: String,
        default: 'General',
        trim: true
    },

    // Image URL (hosted on your CDN)
    image: {
        type: String,
        default: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },

    // Optional: direct WhatsApp number override per product
    // (falls back to the site-wide WhatsApp number if empty)
    whatsappNumber: {
        type: String,
        default: ''
    }
}, { timestamps: true }); // Adds createdAt and updatedAt automatically

module.exports = mongoose.model('Product', productSchema);
