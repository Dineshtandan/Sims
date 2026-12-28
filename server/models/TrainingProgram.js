/**
 * TrainingProgram Model (Year-Round Open Enrollment)
 * ---------------------------------------------------
 * A TrainingProgram is a standing course that is ALWAYS available
 * (no fixed date). Students pick their own date on the booking
 * calendar; admin still approves every booking.
 *
 * This is different from a TrainingSession, which is a specific
 * scheduled class on a specific date.
 */

const mongoose = require('mongoose');

const trainingProgramSchema = new mongoose.Schema({
    // Name of the program (e.g. "Bridal MUA Intensive")
    title: {
        type: String,
        required: [true, 'Please add a program title']
    },

    // Cost of the program (in dollars)
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },

    // What the program covers
    description: {
        type: String,
        default: ''
    },

    // Image URL shown on the Training page
    image: {
        type: String,
        default: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },

    // Length of a session in minutes (used when the student picks a date)
    duration: {
        type: Number,
        default: 180
    }
}, { timestamps: true });

module.exports = mongoose.model('TrainingProgram', trainingProgramSchema);
