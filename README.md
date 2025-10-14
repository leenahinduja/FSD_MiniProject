# Coffee Craze — Full Stack Mini Project

**Stack**: Node.js (Express) + MongoDB + React + Tailwind + Socket.io + Docker + GitHub Actions

This repo is a minimal, working demo for your college lab covering:
- Tailwind responsive UI
- React hooks and Context API
- REST APIs with MongoDB (Mongoose)
- JWT auth and role-based access
- Postman-testable endpoints
- Real-time updates via Socket.io
- Docker + docker-compose
- GitHub Actions (CI build example)

## Quick start (local, with Docker Compose)

1. Make sure Docker & Docker Compose installed.
2. From repository root:
```bash
docker-compose up --build
```
3. Frontend: http://localhost:3000  
   Backend API: http://localhost:5000/api

## Notes
- This is a demo app. Replace secrets in `.env` before production.
- Frontend uses Vite; backend uses Node 18.
- For development without Docker, run backend and frontend separately using node/npm.

