# Authentication & Authorization System

## Project Overview

This project is a secure backend system for a learning platform implementing Authentication and Authorization using Node.js, Express.js, MongoDB, JWT, and bcrypt.

The system supports role-based access control (RBAC) with Admin and Student roles.

---

## Features

- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Role-Based Authorization
- Protected Routes
- Admin & Student Roles
- Profile Management
- Input Validation using express-validator
- MongoDB Integration
- MVC Architecture

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- express-validator

---

## Folder Structure

auth-system/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── .env
├── server.js
└── README.md

---

## Installation

### Clone Repository

git clone <your-github-link>

### Install Dependencies

npm install

### Run Server

npm run dev

---

## Environment Variables

Create a .env file and add:

PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

---

## API Endpoints

### Authentication Routes

#### Register User

POST /api/auth/register

#### Login User

POST /api/auth/login

---

### User Routes

#### Get All Users (Admin Only)

GET /api/users

#### Get Profile

GET /api/users/profile

#### Update Profile

PUT /api/users/profile

---

## Sample Register Request

{
  "name": "Student",
  "email": "student@gmail.com",
  "password": "123456",
  "role": "student"
}

---

## Sample Login Request

{
  "email": "student@gmail.com",
  "password": "123456"
}

---

## Security Features

- Password hashing using bcrypt
- JWT token authentication
- Protected routes
- Role-based access control
- Backend validation

---

## Author

Sush