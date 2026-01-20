# Task List Backend API

A RESTful API for a Task List application built with Node.js, Express, PostgreSQL, and JWT authentication.

## Features

- ✅ User registration and authentication with JWT
- ✅ Secure password hashing with bcrypt
- ✅ Protected task routes with JWT middleware
- ✅ Create and read tasks (per user)
- ✅ Input validation with express-validator
- ✅ PostgreSQL database with proper schema
- ✅ CORS enabled for frontend integration
- ✅ Environment variable configuration

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Validation:** express-validator

## Project Structure

```
task list backend/
├── src/
│   ├── config/
│   │   └── db.js              # PostgreSQL connection pool
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   └── taskController.js  # Task CRUD logic
│   ├── db/
│   │   ├── migrate.js         # Database migration script
│   │   └── schema.sql         # SQL schema reference
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   ├── models/
│   │   ├── User.js            # User database operations
│   │   └── Task.js            # Task database operations
│   ├── routes/
│   │   ├── auth.js            # Authentication routes
│   │   └── tasks.js           # Task routes
│   └── index.js               # Application entry point
├── .env                       # Environment variables (create from .env.example)
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd "task list backend"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   
   Copy `.env.example` to `.env` and update with your PostgreSQL credentials:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file:
   ```env
   PORT=5000
   NODE_ENV=development
   
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=tasklistdb
   DB_USER=your_db_username
   DB_PASSWORD=your_db_password
   
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRES_IN=24h
   ```

4. **Create the PostgreSQL database:**
   ```bash
   createdb tasklistdb
   ```

5. **Run database migrations:**
   ```bash
   npm run migrate
   ```

6. **Start the server:**
   ```bash
   # Development mode (with hot reload)
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start at `http://localhost:5000`

## API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login and get JWT token | Public |
| GET | `/api/auth/me` | Get current user profile | Private |

### Tasks

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/tasks` | Create a new task | Private |
| GET | `/api/tasks` | Get all user's tasks | Private |
| GET | `/api/tasks/:id` | Get a specific task | Private |

### Other

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API information |
| GET | `/health` | Health check |

## API Usage Examples

### Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully.",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "created_at": "2026-01-20T10:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Create a Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -d '{
    "title": "Complete the project"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Task created successfully.",
  "data": {
    "task": {
      "id": 1,
      "user_id": 1,
      "title": "Complete the project",
      "status": "todo",
      "created_at": "2026-01-20T10:00:00.000Z"
    }
  }
}
```

### Get All Tasks
```bash
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer <your_jwt_token>"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "tasks": [
      {
        "id": 1,
        "user_id": 1,
        "title": "Complete the project",
        "status": "todo",
        "created_at": "2026-01-20T10:00:00.000Z"
      }
    ],
    "count": 1
  }
}
```

## Database Schema

### Users Table
| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| email | VARCHAR(255) | Unique email address |
| password | VARCHAR(255) | Hashed password |
| created_at | TIMESTAMP | Creation timestamp |

### Tasks Table
| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| user_id | INTEGER | Foreign key to users |
| title | VARCHAR(500) | Task title |
| status | VARCHAR(20) | 'todo', 'in_progress', or 'done' |
| created_at | TIMESTAMP | Creation timestamp |

## Assumptions & Design Decisions

1. **Task Status Values:** Limited to 'todo', 'in_progress', and 'done'
2. **Default Status:** New tasks default to 'todo' status
3. **User Isolation:** Users can only access their own tasks
4. **Token Expiration:** JWT tokens expire after 24 hours (configurable)
5. **Password Requirements:** Minimum 6 characters
6. **No Update/Delete:** As per requirements, task update and delete are out of scope

## Error Handling

The API uses consistent error response format:
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email address."
    }
  ]
}
```

## HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (validation errors) |
| 401 | Unauthorized (invalid/missing token) |
| 404 | Not Found |
| 409 | Conflict (e.g., email already exists) |
| 500 | Internal Server Error |

## Frontend Integration

This backend is designed to work with a React frontend. Key points:

1. **CORS:** Enabled for all origins (configure `CORS_ORIGIN` in production)
2. **Token Storage:** Store JWT in localStorage or sessionStorage
3. **Authorization Header:** Include `Bearer <token>` in all protected requests

Example fetch from frontend:
```javascript
const response = await fetch('http://localhost:5000/api/tasks', {
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
});
```

## License

ISC
