/**
 * Booking Routes (Appointments)
 * ------------------------------
 * Routes for:
 * - GET    /api/bookings               → List all bookings (admin only)
 * - POST   /api/bookings               → Create a booking request (public)
 * - GET    /api/bookings/availability  → Calendar events: booked + blocked + classes (public)
 * - PUT    /api/bookings/:id           → Update booking status (admin only)
 * - DELETE /api/bookings/:id           → Delete a booking (admin only)
 */

const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const AvailabilityBlock = require('../models/AvailabilityBlock');
const TrainingSession = require('../models/TrainingSession');
const TrainingProgram = require('../models/TrainingProgram');
const { protect } = require('../middleware/authMiddleware');

// GET /api/bookings
// Admin only - shows all bookings in the dashboard.
// Also keeps the database clean: bookings whose date has already
// passed are deleted before the list is returned.
router.get('/', protect, async (req, res) => {
    try {
        // Purge past-dated bookings - they no longer need a slot in the DB
        await Booking.deleteMany({ date: { $lt: new Date() } });
        // Purge legacy 'rejected' rows (old flow kept them; we no longer do)
        await Booking.deleteMany({ status: 'rejected' });

        // populate('service') fills in the full service object (name, price, image)
        const bookings = await Booking.find({})
            .populate('service')
            .populate('classSession')
            .populate('program')
            .sort({ date: 1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST /api/bookings
// Public - visitors request an appointment, class seat, or program slot.
// Before creating, we check the slot isn't already taken by:
//   1. another booking, 2. a training class, 3. a manual block
router.post('/', async (req, res) => {
    const { name, email, phone, date, service, classSession, program, notes, type } = req.body;

    try {
        const bookingDate = new Date(date);
        const bookingType = type || (classSession ? 'class' : program ? 'program' : 'appointment');

        // How long the slot holds the MUA:
        //  - class booking → the whole class duration
        //  - program booking → the program's default session duration
        //  - plain appointment → 1 hour
        let duration = 60;
        if (classSession) {
            const session = await TrainingSession.findById(classSession);
            if (!session) {
                return res.status(400).json({ message: 'That class no longer exists.' });
            }
            duration = session.duration || 60;

            // Capacity check: can this class still take one more student?
            const takenSeats = await Booking.countDocuments({
                classSession,
                status: { $ne: 'rejected' }
            });
            if (takenSeats >= session.capacity) {
                return res.status(400).json({ message: 'Sorry, this class is fully booked.' });
            }
        } else if (program) {
            const prog = await TrainingProgram.findById(program);
            if (!prog) {
                return res.status(400).json({ message: 'That program no longer exists.' });
            }
            duration = prog.duration || 60;
        }

        // Each booking holds the slot for `duration`. Use a buffer to detect overlaps.
        const bufferBefore = new Date(bookingDate.getTime() - duration * 60 * 1000);
        const bufferAfter = new Date(bookingDate.getTime() + duration * 60 * 1000);

        // 1. Check existing bookings (skip rejected ones - they free the slot)
        const existingBooking = await Booking.findOne({
            status: { $ne: 'rejected' },
            date: { $gt: bufferBefore, $lt: bufferAfter }
        });

        // 2. Check training sessions (classes also take the MUA's time)
        const existingClass = await TrainingSession.findOne({
            date: { $gt: bufferBefore, $lt: bufferAfter }
        });

        // 3. Check manual availability blocks
        const existingBlock = await AvailabilityBlock.findOne({
            start: { $lt: bufferAfter },
            end: { $gt: bookingDate }
        });

        // Any overlap → reject the request with a friendly message
        if (existingBooking || existingClass || existingBlock) {
            return res.status(400).json({
                message: 'This time slot overlaps with an existing appointment, class, or blocked time.'
            });
        }

        // No overlap → create the booking (starts as 'pending' until admin confirms)
        const booking = await Booking.create({
            name, email, phone, date, notes,
            type: bookingType,
            service: service || undefined,
            classSession: classSession || undefined,
            program: program || undefined,
            duration
        });
        res.status(201).json(booking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET /api/bookings/availability
// Public - returns calendar events for the FullCalendar on the booking page:
//   - booked/pending slots, manual blocks, and class sessions in one list
router.get('/availability', async (req, res) => {
    try {
        const bookings = await Booking.find({
            status: { $ne: 'rejected' },
            date: { $gte: new Date() } // only upcoming slots matter on the calendar
        }).populate('service');
        const blocks = await AvailabilityBlock.find({ start: { $gte: new Date() } });
        const training = await TrainingSession.find({ date: { $gte: new Date() } });

        const events = [
            // Bookings: pending = yellow, confirmed = salmon
            // (fixed-date class bookings are already covered by the class
            // event below, so only program + appointment bookings appear here)
            ...bookings
                .filter(b => b.type !== 'class')
                .map(b => ({
                    title: b.type === 'program' ? 'Program Slot Reserved'
                        : b.status === 'pending' ? 'Pending Request' : 'Booked',
                    start: b.date,
                    end: new Date(new Date(b.date).getTime() + (b.duration || 60) * 60 * 1000),
                    display: 'background',
                    color: b.status === 'pending' ? '#fde047' : '#ff9f89'
                })),

            // Manual blocks: gray
            ...blocks.map(b => ({
                title: b.reason || 'Blocked',
                start: b.start,
                end: b.end,
                display: 'background',
                color: '#cccccc'
            })),

            // Classes: rose, sized to their duration
            ...training.map(t => ({
                title: t.title,
                start: t.date,
                end: new Date(new Date(t.date).getTime() + t.duration * 60 * 1000),
                color: '#e11d48'
            }))
        ];

        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT /api/bookings/:id
// Admin only - change status (pending → confirmed/rejected).
// Keep the database clean: rejecting a booking DELETES the record
// instead of storing it as 'rejected'.
router.put('/:id', protect, async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        const newStatus = req.body.status || booking.status;

        // Reject → delete the record so the database stays clean
        if (newStatus === 'rejected') {
            await booking.deleteOne();
            return res.json({ message: 'Booking rejected and removed' });
        }

        booking.status = newStatus;
        const updated = await booking.save();
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE /api/bookings/:id
// Admin only - remove a booking entirely
router.delete('/:id', protect, async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (booking) {
            await booking.deleteOne();
            res.json({ message: 'Booking removed' });
        } else {
            res.status(404).json({ message: 'Booking not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;