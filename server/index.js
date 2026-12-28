/**
 * Sims Makeup - Backend Server
 * ============================
 * This is the main entry point for our API server.
 * It sets up Express (the web framework), connects to the database,
 * and wires all the routes (endpoints) together.
 *
 * What happens when this file loads:
 *   1. Load environment variables (.env)
 *   2. Set up DNS (fixes MongoDB Atlas connection issues)
 *   3. Connect to MongoDB
 *   4. Create the Express "app" and add routes
 *   5. Start the server listening for requests
 */

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// ---------------------------------------------------------------
// 1. LOAD ENVIRONMENT VARIABLES
// Local dev: reads server/.env. On Vercel these come from the
// project's Environment Variables settings instead.
// (No override: real process.env values from Vercel always win.)
// ---------------------------------------------------------------
const path = require('path');
dotenv.config({ path: path.resolve(__dirname, '.env') });

const connectDB = require('./config/db');
const { ADMIN_EMAIL } = require('./config/adminConfig');
const mongoose = require('mongoose');

// ---------------------------------------------------------------
// 2. DNS FIX FOR MONGODB ATLAS
// Some networks can't resolve Atlas's SRV records.
// Pointing to public DNS servers usually fixes it.
// ---------------------------------------------------------------
const dns = require('dns');
try {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
    console.warn('Could not set custom DNS servers:', e.message);
}

// ---------------------------------------------------------------
// 3. GRACEFUL ERROR HANDLING
// Don't crash the server if something unexpected happens.
// ---------------------------------------------------------------
process.on('unhandledRejection', (err) => {
    console.error(`Unhandled Rejection: ${err.message}`);
});
process.on('uncaughtException', (err) => {
    console.error(`Uncaught Exception: ${err.message}`);
});

// ---------------------------------------------------------------
// 4. EXPRESS APP + ROUTES
// Routes are wired up IMMEDIATELY (at module load), not after the
// DB connects. On Vercel the first request of a cold start can
// arrive before the DB is ready — if routes only existed inside
// connectDB().then(), that request would get no match and Vercel
// would serve the SPA's index.html instead of JSON. Mongoose
// buffers DB queries until the connection is up, so this is safe.
// ---------------------------------------------------------------
const app = express();
app.use(express.json());

const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:4173',
    process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
    origin: function (origin, callback) {
        if (!origin) return callback(null, true);           // allow curl / Postman
        if (allowedOrigins.includes(origin) || /\.vercel\.app$/.test(origin)) {
            return callback(null, true);
        }
        return callback(new Error('Not allowed by CORS'));
    },
    credentials: true
}));

app.use('/api/users', require('./routes/authRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/training-sessions', require('./routes/trainingRoutes'));
app.use('/api/training-programs', require('./routes/trainingProgramRoutes'));
app.use('/api/training-offers', require('./routes/trainingOfferRoutes'));
app.use('/api/availability', require('./routes/availabilityRoutes'));
app.use('/api/services', require('./routes/serviceRoutes'));
app.use('/api/products', require('./routes/productRoutes'));

app.get('/api/test-route', (req, res) => {
    res.json({ message: 'Test route works', admin: ADMIN_EMAIL, db: mongoose.connection.readyState });
});

// Connect to the database in the background.
// Mongoose queues all queries until this connection is established,
// so requests arriving early are answered once the DB is up instead of
// failing (or worse, the first Vercel request falling through to index.html).
connectDB();

// ---------------------------------------------------------------
// 5. START THE SERVER (local development only)
// On Vercel, api/index.js exports this app and the platform runs it
// as a serverless function — calling listen() there is wrong.
// ---------------------------------------------------------------
const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`✅ Server running on port ${PORT}`);
    });
}

// Export the app so Vercel's serverless entry point can use it
module.exports = app;