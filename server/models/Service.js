/**
 * Service Model (Database Schema)
 * -------------------------------
 * Each Service represents a makeup service that customers can book.
 * Examples: Bridal Makeup, Editorials, Party Glam, etc.
 */

const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    // Display name of the service
    name: {
        type: String,
        required: [true, 'Please add a service name'],
        trim: true  // Remove whitespace from beginning/end
    },

    // Price of the service (in dollars)
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },

    // Description shown on the website
    description: {
        type: String,
        required: [true, 'Please add a description']
    },

    // Image URL (hosted on Unsplash or your CDN)
    image: {
        type: String,
        required: [true, 'Please add an image URL'],
        default: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
}, { timestamps: true }); // Adds createdAt and updatedAt automatically

module.exports = mongoose.model('Service', serviceSchema);