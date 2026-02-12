# Task Management App

A full-stack task management application with authentication and CRUD functionality.

## Tech Stack
- **Frontend**: Next.js, TailwindCSS
- **Backend**: Node.js, Express, MongoDB
- **Authentication**: JWT, bcryptjs

## Prerequisites
- Node.js
- MongoDB (running locally on default port 27017 or update `.env`)

## Setup

1. **Clone the repository** (if applicable)

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

4. **Environment Variables**
   - Backend: The `backend/.env` file is pre-configured for local development.
     ```
     PORT=5000
     MONGO_URI=mongodb://127.0.0.1:27017/intern-assignment
     # Set to true to use in-memory database (if MongoDB is not installed)
     USE_MOCK_DB=true 
     JWT_SECRET=supersecretkey123
     ```

## Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Server runs on `http://localhost:5000`

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend runs on `http://localhost:3000`

## Features
- **User Authentication**: Sign up and Login pages.
- **Dashboard**: View, create, edit, and delete tasks.
- **Protected Routes**: Dashboard is only accessible to logged-in users.
- **API Versioning**: Endpoints prefixed with `/api/v1`.

## Demo Credentials (Mock DB)
Since the app uses an in-memory database by default (`USE_MOCK_DB=true`), you can simply sign up with any email to create a new account.
If running with a real local MongoDB, you can use:
- **Email**: `demo@example.com`
- **Password**: `password123`

## API Documentation
A Postman collection is included in the repository: `postman_collection.json`. Import this file into Postman to test the API endpoints.

## Scaling for Production
To scale this application for a production environment:
1. **Deployment**: Containerize frontend and backend using **Docker**. Orchestrate with **Kubernetes** or use managed services like **AWS ECS** or **DigitalOcean App Platform**.
2. **CORS**: Configure strict CORS policies in `server.js` to allow requests only from the production frontend domain (e.g., `https://my-app.com`).
3. **Environment Management**: Use a secret manager (like **AWS Secrets Manager** or **Vault**) to inject environment variables at runtime instead of `.env` files.
4. **Database Indexing**: In MongoDB, ensure indexes are created on frequently queried fields like `email` (unique) and `user` (for task lookups) to improve read performance.
5. **Caching**: Implement **Redis** to cache the `/api/v1/auth/me` endpoint and other frequent read operations to reduce database load.
6. **Rate Limiting**: Add `express-rate-limit` middleware to prevent abuse and DoS attacks.

