# Buyer Portal – Full Stack Assignment

## Overview

This project is a Buyer Portal build lt as part of a Junior Full-Stack Engineer assignment.
It allows users to register, log in, and manage their favourite properties using a secure backend with JWT authentication.

---

##  Features

### Authentication

* User registration with hashed passwords (bcrypt)
* User login with JWT token generation
* Protected routes using middleware

### Favourites Management

* Add a property to favourites
* View all favourites (user-specific)
* Remove a property from favourites

### 🌐 Frontend (Basic UI)

* Login page
* Dashboard page
* Add/Delete favourites
* Token stored in browser (localStorage)

---

## Tech Stack

### Backend

* Node.js
* Express.js
* PostgreSQL
* JWT (jsonwebtoken)

### Frontend

* HTML
* JavaScript (Fetch API)

---

## Project Structure

```
backend/
│
├── middleware/
│   └── auth.js          # JWT verification middleware
│
├── routes/
│   ├── auth.js          # Register & login routes
│   └── favourites.js    # Favourites CRUD APIs
│
├── public/              # Frontend files
│   ├── login.html
│   ├── dashboard.html
│   ├── script.js
│
├── db.js                # PostgreSQL connection
├── server.js            # Main server file
├── testDb.js            # DB connection test
├── .env                 # Environment variables
├── package.json
```

---

##  Setup Instructions

### 1. Clone the repository

```
git clone <your-repo-link>
cd backend
```

### 2. Install dependencies

```
npm install
```

### 3. Configure environment variables

Create a `.env` file:

```
PORT=3000
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=techkraft_db
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=supersecret
```

---

### 4. Setup Database

Create tables:

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE,
  password TEXT,
  role TEXT DEFAULT 'buyer'
);

CREATE TABLE favourites (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  property_name TEXT
);
```

---

### 5. Run the server

```
node server.js
```

---

### 6. Open the app

```
http://localhost:3000/login.html
```

---

## Application Flow

1. User logs in via login page
2. Server validates credentials and returns JWT
3. Token is stored in localStorage
4. Dashboard uses token to access protected APIs
5. User can add/view/delete favourites

---

## Security Implementation

* Passwords are hashed using bcrypt
* JWT used for authentication
* Protected routes verify token
* Users can only access their own favourites

---

## Challenges & Solutions

| Problem            | Solution                                      |
| ------------------ | --------------------------------------------- |
| Port 5000 conflict | Changed to port 3000                          |
| req.body undefined | Added JSON body + express.json()              |
| Invalid token      | Added `Bearer` in Authorization header        |
| Route not found    | Registered routes properly + restarted server |

---

## Author
Rajesh Shahi
Junior Full-Stack Engineer Candidate

---

## Note

This project focuses on **functionality and backend logic**, as required by the assignment, with a minimal frontend implementation.
