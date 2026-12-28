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
// Reads .env file so we can use MONGODB_URI, JWT_SECRET, etc.
// NOTE: this must run BEFORE we require any config files, because
// they read process.env when they load.
// ---------------------------------------------------------------
const result = dotenv.config({ override: true });
if (result.error) {
    console.warn('⚠️  Could not load .env:', result.error.message);
    console.warn('   Create a .env file at the project root (copy .env.example).');
}

const connectDB = require('./config/db');
const { ADMIN_EMAIL } = require('./config/adminConfig');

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
// 4. CONNECT TO DATABASE
// ---------------------------------------------------------------
const app = express();

connectDB().then(() => {
    // ---------------------------------------------------------------
    // 5. CREATE THE EXPRESS APP
    // ---------------------------------------------------------------
    // Parse JSON request bodies
    app.use(express.json());

    // Allow cross-origin requests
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

    // ---------------------------------------------------------------
    // 6. WIRE UP ROUTES
    // ---------------------------------------------------------------
    app.use('/api/users', require('./routes/authRoutes'));
    app.use('/api/bookings', require('./routes/bookingRoutes'));
    app.use('/api/training-sessions', require('./routes/trainingRoutes'));
    app.use('/api/training-programs', require('./routes/trainingProgramRoutes'));
    app.use('/api/training-offers', require('./routes/trainingOfferRoutes'));
    app.use('/api/availability', require('./routes/availabilityRoutes'));
    app.use('/api/services', require('./routes/serviceRoutes'));
    app.use('/api/products', require('./routes/productRoutes'));

    app.get('/api/test-route', (req, res) => {
        res.json({ message: 'Test route works', admin: ADMIN_EMAIL });
    });

    // ---------------------------------------------------------------
    // 7. START THE SERVER
    // ---------------------------------------------------------------
    const PORT = process.env.PORT || 5000;

    if (process.env.NODE_ENV !== 'production') {
        app.listen(PORT, () => {
            console.log(`✅ Server running on port ${PORT}`);
        });
    }
});

// Export the app so Vercel's serverless entry point can use it
module.exports = app;