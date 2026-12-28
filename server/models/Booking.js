/**
 * Booking Model (Database Schema)
 * --------------------------------
 * This defines what a "booking" looks like in the database.
 * Each booking has these required fields: name, email, phone, date, service
 */

const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    // Customer Information
    name: {
        type: String,
        required: [true, 'Please add a name']  // Required field with error message
    },
    email: {
        type: String,
        required: [true, 'Please add an email']
    },
    phone: {
        type: String,
        required: [true, 'Please add a phone number']
    },

    // Booking Details
    date: {
        type: Date,
        required: [true, 'Please add a booking date']
    },
    service: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',           // Links to the Service model (relational)
        // Not strictly required anymore — training bookings link a
        // classSession or program instead (one of the three is required)
    },
    classSession: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'TrainingSession',  // Set when booking a fixed-date masterclass
    },
    program: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'TrainingProgram',  // Set when booking a year-round open program
    },

    // What kind of booking this is (drives which link above is used)
    type: {
        type: String,
        enum: ['appointment', 'class', 'program'],
        default: 'appointment'
    },

    // How long the slot takes (minutes) — shown on the availability calendar
    duration: {
        type: Number,
        default: 60
    },

    // Status tracking (pending → confirmed → rejected)
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'rejected'], // Only these 3 values allowed
        default: 'pending'
    },

    notes: {
        type: String,
        default: ''
    }
}, { timestamps: true }); // Automatically adds createdAt and updatedAt

module.exports = mongoose.model('Booking', bookingSchema);