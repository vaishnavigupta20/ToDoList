# Taskr — Todo App with Auth

Full-stack Todo app built with **HTML · CSS · JS · MongoDB · Express**.

## Features
- Register & Login with JWT authentication
- Passwords hashed with bcrypt (12 rounds)
- Create, complete, edit (double-click), delete todos
- Priority levels: low / medium / high
- Filter: All / Active / Completed
- Clear completed todos in one click
- Inline editing with double-click
- Persistent sessions via localStorage

## Tech Stack
| Layer     | Tech                        |
|-----------|-----------------------------|
| Frontend  | HTML, CSS, Vanilla JS       |
| Backend   | Node.js, Express            |
| Database  | MongoDB (via Mongoose)      |
| Auth      | JWT + bcryptjs              |

## Project Structure
```
todo-app/
├── backend/
│   ├── models/
│   │   ├── User.js       # User schema + password hashing
│   │   └── Todo.js       # Todo schema
│   ├── routes/
│   │   ├── auth.js       # /api/auth/register, login, me
│   │   └── todos.js      # /api/todos CRUD
│   ├── middleware/
│   │   └── auth.js       # JWT protect middleware
│   ├── server.js         # Express app entry point
│   ├── package.json
│   └── .env.example
└── frontend/
    └── index.html        # Single-page frontend
```

## Setup & Run

### 1. Install MongoDB
Make sure MongoDB is running locally on `mongodb://localhost:27017`
- macOS: `brew services start mongodb-community`
- Linux: `sudo systemctl start mongod`
- Or use [MongoDB Atlas](https://cloud.mongodb.com) (free cloud option)

### 2. Install dependencies
```bash
cd backend
npm install
```

### 3. Configure environment
```bash
cp .env.example .env
# Edit .env with your values (especially JWT_SECRET)
```

### 4. Start the server
```bash
npm run dev      # development (with nodemon)
# or
npm start        # production
```

### 5. Open in browser
```
http://localhost:5000
```

## API Endpoints

### Auth
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| POST   | /api/auth/register    | Register new user    |
| POST   | /api/auth/login       | Login                |
| GET    | /api/auth/me          | Get current user     |

### Todos (all require Bearer token)
| Method | Endpoint              | Description               |
|--------|-----------------------|---------------------------|
| GET    | /api/todos            | Get todos (filter=all/active/completed) |
| POST   | /api/todos            | Create todo               |
| PUT    | /api/todos/:id        | Update todo (text/completed/priority) |
| DELETE | /api/todos/:id        | Delete todo               |
| DELETE | /api/todos            | Delete all completed todos |

## Environment Variables
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todoapp
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d
```
