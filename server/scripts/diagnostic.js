const dotenv = require('dotenv');
const path = require('path');
const dns = require('dns');

// Path to .env (resolve from project root, one dir up from scripts/)
const rootDir = path.resolve(__dirname, '..');
const envPath = path.join(rootDir, '.env');
console.log('Loading .env from:', envPath);

const result = dotenv.config({ path: envPath, override: true });
if (result.error) {
    console.error('Error loading .env file:', result.error.message);
}

console.log('--- ENVIRONMENT DIAGNOSTIC ---');
const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
if (uri) {
    console.log('Mongo URI found in env.');
    const masked = uri.replace(/:([^@]+)@/, ':****@');
    console.log('Masked URI:', masked);

    // Check for "sima" in the URI
    if (uri.includes('sima')) {
        console.log('!! WARNING: URI contains "sima" !!');
    }
} else {
    console.log('Mongo URI NOT FOUND in process.env (need MONGODB_URI or MONGO_URI)');
}

// Derive the Atlas host from the configured URI, or fall back to a known cluster
let host = 'makeup.3anoac1.mongodb.net';
if (uri) {
    try {
        host = new URL(uri).host;
    } catch (e) {
        console.log('Could not parse host from URI; using default host for DNS check');
    }
}
console.log(`Checking DNS for ${host}...`);
dns.resolveSrv(`_mongodb._tcp.${host}`, (err, addresses) => {
    if (err) {
        console.error('DNS SRV Resolution Failed:', err.message);
    } else {
        console.log('DNS SRV Resolution Success:', addresses);
    }
});
