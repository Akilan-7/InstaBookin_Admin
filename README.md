# Instabookin Admin Panel

A React + Tailwind CSS admin dashboard for the Instabookin Health platform.

## Tech Stack
- React 18 + Vite
- React Router v6
- Tailwind CSS
- Recharts (charts)
- Lucide React (icons)
- DM Sans + Syne (fonts)

## Getting Started

```bash
npm install
cp .env.example .env       # set your backend URL
npm run dev
```

## Demo Login
- Email: `admin@instabookin.com`
- Password: `admin123`

## Pages
- `/login` — Admin login
- `/` — Dashboard (stats, charts, recent bookings)
- `/bookings` — Manage all bookings (filter, view, update status)
- `/nurses` — Nurse hiring applications (approve / reject)

## Connecting to Backend (MERN)
All API calls are in `src/utils/api.js`. Replace mock data imports in pages
with real `api.*` calls once your Express backend is ready.

Expected endpoints:
- POST   /api/admin/login
- GET    /api/bookings
- PATCH  /api/bookings/:id/status
- GET    /api/nurses/applications
- PATCH  /api/nurses/applications/:id/status
- GET    /api/admin/stats
