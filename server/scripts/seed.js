/**
 * Database Seed Script
 * --------------------
 * Run this to populate your database with initial services.
 * Usage: node scripts/seed.js
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load env from server/.env
dotenv.config({ path: path.join(__dirname, '../.env') });

const Service = require('../models/Service');
const TrainingSession = require('../models/TrainingSession');

const services = [
    {
        name: 'Bridal Makeup',
        price: 150,
        description: 'Complete bridal glam including consultation and trial.',
        image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80'
    },
    {
        name: 'Editorial Glam',
        price: 120,
        description: 'High-fashion makeup for photoshoots and events.',
        image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80'
    },
    {
        name: 'Party / Event',
        price: 85,
        description: 'Perfect for birthdays, nights out, and special occasions.',
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80'
    }
];

const seed = async () => {
    try {
        const uri = process.env.MONGODB_URI;
        if (!uri || uri.includes('xxxxx')) {
            console.error('❌ ERROR: Please set a valid MONGODB_URI in server/.env first!');
            process.exit(1);
        }

        console.log('🔌 Connecting to database for seeding...');
        await mongoose.connect(uri);

        // Clear existing data (optional - safer for first launch)
        console.log('🧹 Cleaning old services...');
        await Service.deleteMany({});

        console.log('🌱 Seeding new services...');
        await Service.insertMany(services);

        console.log('✅ Seeding complete!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error.message);
        process.exit(1);
    }
};

seed();
