/**
 * Admin Credentials
 * -----------------
 * The admin login used at /admin on the website.
 *
 * Values here are the DEFAULTS.
 * You can override them by setting ADMIN_EMAIL / ADMIN_PASSWORD
 * in your .env file (see .env.example).
 *
 * ⚠️ For a public website, change these to something strong!
 */

module.exports = {
    // Defaults (used if no .env values are set)
    ADMIN_EMAIL: process.env.ADMIN_EMAIL || 'sima@website.com',
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'Sima',
};