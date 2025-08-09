# Party Planner - Full MVP Starter

## Features included
- Backend: Node.js + Express + Mongoose (auth, events, RSVP, tasks)
- Frontend: React + Vite + Tailwind (pages for listing, dashboard, event create, event detail)
- Seed script to populate sample user and event
- Env examples and simple auth (JWT)

## Setup (local)
1. Start MongoDB (local) or provide MONGO_URI.
2. Backend:
   ```
   cd backend
   npm install
   cp .env.example .env
   # edit .env if needed
   npm run seed
   npm run dev
   ```
3. Frontend:
   ```
   cd frontend
   npm install
   npm run dev
   ```
Frontend default dev server: http://localhost:5173
"# party-and-event-planer-app" 
