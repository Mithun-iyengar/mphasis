# Demo Login

Professional MERN authentication app with Bootstrap UI.

## Features

- Signup with `name`, `email`, `phone`, `password`
- Login using **name or email or phone** + password
- JWT-based authentication
- Protected profile endpoint (`/api/auth/me`)
- Dashboard shows logged-in user's name
- Registered users list page (without passwords)
- MongoDB persistence for new signups

## Tech Stack

- Frontend: React (Vite), React Router, Axios, Bootstrap
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs

## Project Structure

- `frontend` - React app
- `backend` - Express API

## Environment Variables

Backend (`backend/.env`):

- `PORT=5000`
- `MONGO_URI=mongodb://127.0.0.1:27017/mern_auth_db`
- `JWT_SECRET=super_secret_change_this_in_production`
- `JWT_EXPIRES_IN=7d`
- `CLIENT_URL=http://localhost:5173`

Frontend (`frontend/.env` optional):

- `VITE_API_URL=http://localhost:5000/api`

## Run

From project root:

1. `npm install`
2. `npm run dev`

App URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API Endpoints

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me` (Bearer token)
- `GET /api/auth/users`
