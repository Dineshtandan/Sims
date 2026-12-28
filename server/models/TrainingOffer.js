/**
 * TrainingOffer Model (Database Schema)
 * -------------------------------------
 * A time-limited special offer for training
 * (e.g. "Diwali Special - 20% off"). The admin creates it with a
 * start/end date, and it applies automatically to the linked course
 * only while the current date is inside that window.
 */

const mongoose = require('mongoose');

const trainingOfferSchema = new mongoose.Schema({
    // Short name of the offer (e.g. "Diwali Special", "New Year Promo")
    title: {
        type: String,
        required: [true, 'Please add an offer title']
    },

    // Discount percentage (e.g. 20 = 20% off)
    discountPercent: {
        type: Number,
        required: [true, 'Please add a discount percentage'],
        min: [1, 'Discount must be at least 1%'],
        max: [90, 'Discount cannot exceed 90%']
    },

    // Offer applies to a specific course (TrainingSession program)
    // or to ALL training when left empty
    appliesTo: {
        type: String,
        default: '', // '' = all training programs
        trim: true
    },

    // Validity window (admin controls when the offer is live)
    startDate: {
        type: Date,
        required: [true, 'Please add a start date']
    },
    endDate: {
        type: Date,
        required: [true, 'Please add an end date']
    }
}, { timestamps: true });

// Only offers whose window is currently live
trainingOfferSchema.statics.findActive = async function () {
    const now = new Date();
    return this.find({ startDate: { $lte: now }, endDate: { $gte: now } });
};

module.exports = mongoose.model('TrainingOffer', trainingOfferSchema);
