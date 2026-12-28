# Sims Makeup – Frontend

React 19 + Vite + TailwindCSS frontend for the Sims Makeup booking platform.

## Scripts

```bash
npm run dev      # Development server at http://localhost:5173
npm run build    # Production build (outputs to /dist)
npm run preview  # Preview the production build locally
npm run lint     # ESLint check
```

## Available APIs

| Endpoint | Purpose |
|----------|---------|
| `/api/services` | Get services (GET), create/delete (POST/DELETE) |
| `/api/users/login` | Admin login |
| `/api/bookings` | Create booking (POST), list (GET), update/delete |
| `/api/bookings/availability` | Calendar events for FullCalendar |
| `/api/training-sessions` | Academy classes |
| `/api/availability/block` | Admin blocks unavailable slots |

## Environment

The frontend reads the API URL from `VITE_API_URL`. If not set, it defaults to `/api` which works with the Vite dev server proxy and Vercel rewrites.

## Folder Structure

```
src/
├── api/          # Axios instance
├── assets/       # Static files (logos, images)
├── components/   # Shared components (Navbar, Modal, Table, etc.)
├── context/      # Auth/User context provider
├── pages/        # Route-level components
├── App.jsx       # Main layout + routes
└── main.jsx      # Entry point
```