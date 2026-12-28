/**
 * Database Connection
 * -------------------
 * This file connects our Node.js server to MongoDB Atlas.
 * It's a simple function that gets called when the server starts.
 */

const mongoose = require('mongoose');

const connectDB = async () => {
    // Look for database URL in environment variables
    // MONGODB_URI is primary, MONGO_URI is an alias
    const uri = process.env.MONGODB_URI || process.env.MONGO_URI;

    if (!uri) {
        console.error('❌ FATAL: No MongoDB URI found! Add MONGODB_URI to your .env file');
        console.error('   Example .env content:');
        console.error('   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname');
        return;
    }

    try {
        // Hide password in logs for security
        const maskedUri = uri.replace(/:([^@]+)@/, ':****@');
        console.log('🔌 Connecting to MongoDB:', maskedUri);

        // Connect with some helpful options
        const conn = await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 10000, // Wait up to 10s
            socketTimeoutMS: 45000,          // Wait up to 45s for responses
            family: 4,                         // Use IPv4 only (avoids connection issues)
        });

        console.log('✅ MongoDB Connected:', conn.connection.host);
    } catch (error) {
        console.error('❌ MongoDB Connection Failed:', error.message);
        console.error('   Common fixes:');
        console.error('   1. Check your IP is whitelisted in MongoDB Atlas');
        console.error('   2. Verify username/password in connection string');
        console.error('   3. Make sure MongoDB Atlas cluster is online');
    }
};

module.exports = connectDB;