# MERN Authentication

A full-stack authentication application built with MongoDB, Express, React, and Node.js. It supports user registration, login with username or email, JWT-based authentication using HTTP-only cookies, protected routes, and logout.

## Live Demo

- **Frontend:** [https://mern-auth-inky-ten.vercel.app](https://mern-auth-inky-ten.vercel.app)
- **Backend:** [https://mern-auth-uk27.onrender.com](https://mern-auth-uk27.onrender.com)
- **Health check:** [https://mern-auth-uk27.onrender.com/api/health](https://mern-auth-uk27.onrender.com/api/health)

## Features

- User registration with input validation
- Login using username or email
- Password hashing with bcrypt
- JWT authentication stored in an HTTP-only cookie
- Protected API endpoint for retrieving the current user
- Protected and guest-only frontend routes
- Persistent login state checked through the current-user endpoint
- Logout by clearing the authentication cookie
- Centralized Axios client with credentials enabled
- MongoDB Atlas for the deployed database

## Tech Stack

### Frontend

- React
- Vite
- React Router
- Axios

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Tokens (`jsonwebtoken`)
- bcrypt
- cookie-parser
- cors
- dotenv

### Deployment Platforms

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## Project Structure

```text
mern-auth/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
└── README.md
```

> The exact frontend subfolder names may differ depending on the current implementation.

## API Endpoints

The backend base URL is:

```text
https://mern-auth-uk27.onrender.com
```

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Not required |
| POST | `/api/auth/login` | Log in with username/email and password | Not required |
| GET | `/api/auth/me` | Get the currently authenticated user | Required |
| POST | `/api/auth/logout` | Clear the authentication cookie | Not required |
| GET | `/api/health` | Check API health | Not required |

Authentication is cookie-based. The browser must allow credentials, and frontend requests use Axios with `withCredentials: true`.

## Run Locally

### Prerequisites

- Node.js and npm
- MongoDB running locally, or a MongoDB Atlas connection string
- Git

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd mern-auth
```

### 2. Configure the backend

```bash
cd backend
npm install
cp .env.example .env
```

Set the values in `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_auth
JWT_SECRET=replace_with_a_long_random_secret
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Use the MongoDB URI that matches your local database setup. Never commit the real `.env` file or publish secrets.

Start the backend:

```bash
npm run dev
```

The API should be available at `http://localhost:5000`.

### 3. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

Set `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| `PORT` | Port used by the Express server. Render supplies this automatically in deployment. |
| `MONGO_URI` | MongoDB connection URI |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `NODE_ENV` | `development` locally and `production` in deployment |
| `CLIENT_URL` | Exact frontend origin allowed by CORS |

### Frontend

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL, including `/api` |

Vite variables prefixed with `VITE_` are exposed to the browser. Do not put passwords, JWT secrets, or database credentials in frontend environment variables.

## Authentication Flow

1. A user submits the registration form.
2. The backend validates the submitted fields and checks for an existing username or email.
3. The password is hashed with bcrypt before the user record is saved.
4. During login, the backend verifies the password and signs a JWT.
5. The JWT is sent in an HTTP-only cookie.
6. Protected API requests send the cookie with credentials enabled.
7. The authentication middleware verifies the JWT before allowing access to protected endpoints.
8. The frontend checks the session through `/api/auth/me`.
9. Logout clears the authentication cookie.

## Deployment

The deployed application uses:

- **Vercel** for the React frontend
- **Render** for the Express API
- **MongoDB Atlas** for the production database

Configure production environment variables in the hosting dashboards rather than committing them to the repository. Set the backend `CLIENT_URL` to the exact Vercel production origin and set the frontend `VITE_API_URL` to the Render API base URL.

The deployed frontend and backend use different domains, so cookie attributes, CORS credentials, and browser cookie policies must be configured consistently.

## Security Notes and Current Scope

This is a learning and portfolio project. It implements password hashing, JWT verification, HTTP-only cookies, input validation, and protected routes. It is **not yet a fully hardened authentication service**.

The following hardening work remains part of the next development phase:

- CSRF protection for cookie-authenticated state-changing requests
- Rate limiting for registration and login endpoints
- Further production security review and testing

Do not use this project as-is for sensitive production workloads until the remaining security work has been implemented and reviewed.

## Future Improvements

- CSRF protection
- Login and registration rate limiting
- OAuth 2.0 / OpenID Connect sign-in
- Refresh-token and session-management strategy
- Role-based access control
