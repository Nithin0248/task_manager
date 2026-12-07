# TaskFlow: Task Management & Team Collaboration System

A full-stack task management application built with the MERN stack. Users can register, log in, create and manage tasks, track their progress, and view task statistics on a dashboard.

## Features

- User registration and login with JWT authentication
- Password hashing with bcrypt
- Protected routes on both frontend and backend
- Create, view, edit and delete tasks
- Task priority (Low / Medium / High) and status (Pending / In Progress / Completed)
- Dashboard cards showing total, pending, in progress and completed tasks
- Search by title, filter by status and priority, sort by due date or created date
- Users can only access and modify their own tasks
- Request validation and proper error handling
- Responsive, user-friendly interface

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React (Vite), React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Security | JWT, bcryptjs, express-validator |

## Project Structure

```
task-manager/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/     # Request handling logic
│   ├── middleware/      # Auth and error handling
│   ├── models/          # Mongoose schemas (User, Task)
│   ├── routes/          # API routes
│   └── server.js
├── frontend/
│   └── src/
│       ├── api/         # Axios instance
│       ├── components/  # Reusable UI components
│       ├── context/     # Authentication state
│       └── pages/       # Login, Register, Dashboard
├── postman/             # Postman collection
└── screenshots/
```

## Setup Instructions

### Prerequisites

- Node.js v18 or higher
- A MongoDB database (MongoDB Atlas free tier or a local installation)

### 1. Clone the repository

```bash
git clone https://github.com/Nithin0248/task-manager-mern.git
cd task-manager-mern
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (see `.env.example`):

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the server:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 3. Set up the frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/` (see `.env.example`):

```
VITE_API_URL=http://localhost:5000/api
```

Start the app:

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## API Documentation

Routes marked "Yes" require the header `Authorization: Bearer <token>`. The token is returned by the register and login endpoints.

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Register a user (name, email, password) |
| POST | `/api/auth/login` | No | Log in and receive a JWT |
| GET | `/api/auth/profile` | Yes | Get the logged-in user's profile |
| POST | `/api/tasks` | Yes | Create a task |
| GET | `/api/tasks` | Yes | Get all of the user's tasks |
| GET | `/api/tasks/stats` | Yes | Get task counts for the dashboard |
| PUT | `/api/tasks/:id` | Yes | Update a task |
| PATCH | `/api/tasks/:id/status` | Yes | Update only the task status |
| DELETE | `/api/tasks/:id` | Yes | Delete a task |

**Query parameters for `GET /api/tasks`:**

| Parameter | Values | Purpose |
|---|---|---|
| `search` | any text | Search tasks by title |
| `status` | Pending, In Progress, Completed | Filter by status |
| `priority` | Low, Medium, High | Filter by priority |
| `sortBy` | createdAt, dueDate | Field to sort by |
| `order` | asc, desc | Sort direction |

**Example request body (create task):**

```json
{
  "title": "Finish MERN assignment",
  "description": "Backend first, then frontend",
  "dueDate": "2026-12-10",
  "priority": "High",
  "status": "Pending"
}
```

A Postman collection is included in the `postman/` folder. Import it into Postman, run **Login** once, and the token is applied to all other requests automatically.

## Database Design

**User**
- `name`, `email` (unique), `password` (hashed), timestamps

**Task**
- `user` (reference to User), `title`, `description`, `dueDate`, `priority`, `status`, timestamps

One user has many tasks. Every task query filters by the logged-in user's id, so users can only access their own data.

## Security

- Passwords are hashed with bcrypt before being stored
- JWT is verified by middleware on every protected route
- Task queries are scoped to the authenticated user
- Incoming data is validated with express-validator
- Secrets are stored in environment variables; `.env` files are not committed

## Author

Yeripilli Nithin
[GitHub](https://github.com/Nithin0248) | [LinkedIn](https://www.linkedin.com/in/yeripilli-nithin-956907261/)
