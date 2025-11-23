# Leave Management System

This project is a Leave Management System consisting of a backend API and a frontend React application.

## Project Overview

The system allows users to manage leave applications and view their leave history and balance. The backend provides RESTful API endpoints for user and leave management. The frontend is a React app that interacts with the backend API.

---

## Backend

### Technology Stack

- Node.js
- Express.js
- MongoDB with Mongoose ODM
- JWT (JSON Web Tokens) for authentication
- bcryptjs for password hashing
- dotenv for environment variable management
- CORS enabled for cross-domain requests

### Getting Started

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `backend` directory to specify environment variables such as:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

4. Start the development server (with automatic reload using nodemon):
   ```bash
   npm run dev
   ```

The backend server runs on port 5000 (by default).

### API Routes

- `/api/users`: User registration, login, and management
- `/api/leaves`: Managing leave applications, approvals, and history

---

## Frontend

### Technology Stack

- React (using react-scripts)
- React Router DOM for routing
- Axios for HTTP API requests

### Getting Started

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend React app will run in development mode, usually available at `http://localhost:3000`.

---

## Git Version Control

### Initializing Git and pushing to GitHub

If you have not initialized a git repository yet, run:

```bash
git init
```

Add all the project files:

```bash
git add .
```

Commit your changes:

```bash
git commit -m "Initial commit - Leave Management System"
```

Create a new branch (optional but recommended):

```bash
git checkout -b blackboxai/initial-commit
```

Add remote GitHub repository:

```bash
git remote add origin https://github.com/yourusername/your-repo-name.git
```

Push your branch to GitHub:

```bash
git push -u origin blackboxai/initial-commit
```

---

## Notes

- Ensure you replace `your_mongodb_connection_string`, `your_jwt_secret`, and the GitHub repository URL with your actual values.
- The `.env` file should not be committed to GitHub; it should be included in `.gitignore`.
