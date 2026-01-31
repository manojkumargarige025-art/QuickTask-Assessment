# QuickTask - MERN Assessment Project

**Author:** Manoj Kumar  
**Email:** manojkumargarige025@gmail.com

## Project Overview

QuickTask is a MERN stack project built for the LeadMasters AI technical assessment.  
It demonstrates:

- Node.js + Express backend with REST APIs
- JWT-based authentication and route protection
- MongoDB Atlas integration
- Frontend with React for login and task management
- Full CRUD operations for user-specific tasks

---

## Features

### Backend
- **User Authentication:** Register & Login with JWT
- **Task Management:** Create, Read, Update, Delete tasks
- **Protected Routes:** Only authenticated users can access tasks
- **Database:** MongoDB Atlas with Mongoose
- **Middleware:** Authentication middleware for JWT validation

### Frontend
- **Login Page:** User login with email & password
- **Tasks Page:** Add new tasks and view existing tasks
- **API Integration:** Frontend connects to backend via Axios
- **JWT Storage:** Token saved in `localStorage` and used in API headers

---

## Installation & Setup

### Backend
```bash
cd backend
npm install  
```
## Create .env file
MONGO_URI=<Your MongoDB Atlas URI>
JWT_SECRET=<Your JWT secret>

##Start backend:
node server.js

##Frontend
cd frontend
npm install
npm run dev

##Open in browser:
http://localhost:5173
