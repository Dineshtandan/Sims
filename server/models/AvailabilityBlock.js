/**
 * AvailabilityBlock Model (Database Schema)
 * -----------------------------------------
 * Blocks time slots so customers can't book unavailable times.
 * Used by admin to block personal days, vacations, events, etc.
 */

const mongoose = require('mongoose');

const availabilityBlockSchema = new mongoose.Schema({
    // Start of the blocked period
    start: {
        type: Date,
        required: [true, 'Please add a start date']
    },

    // End of the blocked period
    end: {
        type: Date,
        required: [true, 'Please add an end date']
    },

    // Optional reason for the block (e.g., "Vacation", "Private Event")
    reason: {
        type: String,
        default: 'Unavailable'
    }
}, { timestamps: true });

module.exports = mongoose.model('AvailabilityBlock', availabilityBlockSchema);