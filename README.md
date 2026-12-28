# Sims Makeup

Professional makeup artistry & training platform. A modern MERN-stack booking system for services, masterclasses, and time-based availability.

## Quick Start (Local Development)

**Prerequisites:** Node.js 18+, MongoDB Atlas (or local MongoDB), Git

1. Clone and enter the project:
   ```bash
   cd C:\Sims\ Makeup\op\Sims
   ```

2. Install dependencies (both client and server):
   ```bash
   cd server && npm install && cd ..
   cd client && npm install && cd ..
   ```
   (or run `npm install` inside each folder)

3. Create a `.env` file in **`server/`** (copy `server/.env.example`, then `server/.env`):
   ```env
   MONGODB_URI=mongodb+srv://<user>:<password>@makeup.3anoac1.mongodb.net/makeup
   JWT_SECRET=<long random string>
   ADMIN_EMAIL=sima@website.com
   ADMIN_PASSWORD=<your password>
   FRONTEND_URL=http://localhost:5173
   PORT=5000
   ```

   > The server also accepts `MONGO_URI` as an alias for `MONGODB_URI`.
   > Generate a JWT secret with: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`

4. Seed the database with default services (one-time):
   ```bash
   cd server && npm run seed
   ```

5. Run in development mode:
   ```bash
   npm run dev
   ```
   - Client: <http://localhost:5173>
   - API: <http://localhost:5000>

## Deployment

This project is configured for Vercel. The `vercel.json` rewrites all `/api/*` routes to the server bundle, and serves the React build from `client/dist`.

Deploy via Vercel CLI or the Vercel dashboard.

## Project Structure

```
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── api/             # Axios instance & helpers
│   │   ├── components/      # Reusable UI (Navbar, Modal, Table, etc.)
│   │   ├── context/         # React Context (Auth/User)
│   │   ├── pages/           # Route targets (Home, Booking, Admin, etc.)
│   │   └── assets/          # Images, fonts
│   └── public/
│
├── server/                  # Express API backend
│   ├── config/              # DB connection, admin config
│   ├── middleware/          # Auth middleware
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API endpoints
│   └── scripts/             # Debug & utility scripts
│
├── api/index.js             # Vercel serverless entry point
└── vercel.json              # Vercel configuration
```

## Admin Access

- **URL:** <http://localhost:5173/admin>
- **Email:** `sima@website.com` (default — set `ADMIN_EMAIL` in `server/.env` to change)
- **Password:** `Sima` (default — set `ADMIN_PASSWORD` in `server/.env`; change this for a public site!)

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` (root) | Starts both client (Vite) and server (nodemon) concurrently |
| `npm run build` (root) | Builds the React client for production |
| `npm run seed` (in `server/`) | Seeds the database with default services |
| `node server/scripts/diagnostic.js` | Check DNS resolution and env setup |
| `node server/scripts/debug-db.js` | Inspect collections in MongoDB |
| `node server/scripts/test-api.js` | Exercise the API endpoints |

## Troubleshooting

### MongoDB Connection Issues

*Error: `Connect ECONNREFUSED`, `DNS SRV resolution failed`, or `MONGODB_URI not defined`*

- Ensure your MongoDB Atlas IP whitelist allows `0.0.0.0/0` (or your IP)
- The server sets DNS to `8.8.8.8, 1.1.1.1` for Atlas SRV resolution — run `node server/scripts/diagnostic.js` to see details
- Double-check the connection string in `.env` (should include `?retryWrites=true&w=majority`)

### CORS Errors

If you see "Not allowed by CORS":
- Development: the server allows `http://localhost:5173` automatically
- Production: set `FRONTEND_URL` in Vercel environment variables

### CSS / Tailwind Not Loading

Sometimes Vite needs a refresh:
1. Stop `npm run dev` (Ctrl+C)
2. Run `npm run dev` again

### Port Already in Use

- Change `PORT` in `.env` for the server
- Change `VITE_PORT` (or use `vite.config.js` proxy) for the client

## Features

- **Booking Calendar** with overlap detection (bookings, blocks, classes)
- **Admin Dashboard** (inquiries, schedule blocks, academy classes, services)
- **Training Sessions** (masterclasses with capacity tracking)
- **Service Management** (add/edit/delete services with images)