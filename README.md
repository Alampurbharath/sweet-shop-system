
# Sweet Shop Management System

## Overview
Full-stack Sweet Shop Management System (Node.js + Express backend with SQLite via Sequelize, React frontend).
This package is ready to run locally.

## Quick start - Backend
1. Open a terminal and go to `backend/`
2. Copy `.env.sample` to `.env` and edit if needed:
   - `PORT` (default 5000)
   - `JWT_SECRET` (set a secret)
   - `DB_STORAGE` (path to SQLite file; default `./database.sqlite`)
3. Install dependencies:
   ```
   npm install
   ```
4. Run the server:
   ```
   npm run dev
   ```
5. Server will start at `http://localhost:5000`

## Quick start - Frontend
1. Open a terminal and go to `frontend/`
2. Install dependencies:
   ```
   npm install
   ```
3. Start dev server:
   ```
   npm start
   ```
4. The React app proxies API calls to `/api` (when running frontend with dev server on default port 3000 and backend on 5000, set up a proxy or run both and use absolute URLs).

## Testing
From `backend/` run:
```
npm test
```

## AI Usage
- Tool: ChatGPT (used to generate project scaffold, controllers, and tests).
- Reflection: The project scaffold was bootstrapped and then refined manually to ensure security and TDD conformity.

## Notes
- The backend uses SQLite for convenience (no DB server required). This satisfies the assignment's database requirement.
- For production or deployment, replace SQLite with PostgreSQL (change Sequelize config).
