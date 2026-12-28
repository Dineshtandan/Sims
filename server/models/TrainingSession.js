/**
 * TrainingSession Model (Database Schema)
 * ---------------------------------------
 * Each TrainingSession represents a masterclass or workshop.
 * Students can book spots (capacity = max students).
 */

const mongoose = require('mongoose');

const trainingSessionSchema = new mongoose.Schema({
    // Name of the class/workshop
    title: {
        type: String,
        required: [true, 'Please add a class title']
    },

    // When the class happens (date and time)
    date: {
        type: Date,
        required: [true, 'Please add a date']
    },

    // How much it costs (in dollars)
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },

    // Length of class in minutes (default: 3 hours = 180 minutes)
    duration: {
        type: Number,
        default: 180
    },

    // Maximum number of students (capacity)
    capacity: {
        type: Number,
        required: [true, 'Please add capacity']
    },

    // Current number of enrolled students
    enrolled: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

module.exports = mongoose.model('TrainingSession', trainingSessionSchema);