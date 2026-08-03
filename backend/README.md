# QORA Backend

Backend API for the QORA Doctor Appointment Booking System.

Built using:

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT Authentication
- Joi Validation

---

# Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
cd backend

npm install
```

---

# Environment Variables

Create a `.env` file.

```env
PORT=5000

DB_HOST=your_database_host
DB_PORT=3306
DB_NAME=your_database_name
DB_USER=your_database_username
DB_PASSWORD=your_database_password

JWT_SECRET=your_secret_key
```

---

# Run the Server

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

# Project Structure

```
src
│
├── config
│   └── database.js
│
├── controllers
│
├── middleware
│   ├── auth.middleware.js
│   ├── error.middleware.js
│   ├── logger.middleware.js
│   └── validate.middleware.js
│
├── models
│
├── routes
│
├── services
│
├── validations
│
├── utils
│
├── app.js
└── server.js
```

---

# Features

## Authentication

- Register Doctor
- Register Patient
- Login
- JWT Authentication
- Role-based Authorization

---

## Doctor

- Get Profile
- Update Profile
- Search Doctors
- Get Doctor Details

---

## Availability

- Create Slot
- Update Slot
- Delete Slot
- View Availability
- Pagination

---

## Appointment

- Book Appointment
- Cancel Appointment
- Doctor Appointment History
- Patient Appointment History

---

## Validation

Implemented using Joi.

Validates

- Request Body
- Request Params
- Query Parameters

---

## Logging

Every request is logged.

Example

```
GET /api/doctors/profile

Status : 200

Time : 18 ms
```

---

# API Endpoints

## Authentication

| Method | Endpoint |
|----------|-----------------------|
| POST | /api/auth/register |
| POST | /api/auth/login |

---

## Doctor

| Method | Endpoint |
|----------|------------------------------|
| GET | /api/doctors/profile |
| PUT | /api/doctors/profile |
| GET | /api/doctors/search |
| GET | /api/doctors/:id |

---

## Patient

| Method | Endpoint |
|----------|------------------------------|
| GET | /api/patients/profile |
| PUT | /api/patients/profile |

---

## Availability

| Method | Endpoint |
|----------|------------------------------|
| POST | /api/availability |
| GET | /api/availability |
| PUT | /api/availability/:id |
| DELETE | /api/availability/:id |

---

## Appointment

| Method | Endpoint |
|----------|--------------------------------|
| POST | /api/appointments |
| PATCH | /api/appointments/:id/cancel |
| GET | /api/appointments/doctor |
| GET | /api/appointments/patient |

---

# Authentication

Protected routes require

```
Authorization: Bearer <JWT_TOKEN>
```

---

# Pagination

Supported APIs

- Doctor Search
- Doctor Appointments
- Patient Appointments
- Availability

Parameters

```
?page=1

?limit=10
```

---

# Search Doctors

Supports filtering by

- Name
- Specialization
- Available Date

Example

```
GET /api/doctors/search?name=John&specialization=Cardiologist&availableDate=2026-08-10&page=1&limit=10
```

---

# Error Response

```json
{
    "success": false,
    "message": "Availability slot already exists"
}
```

---

# Success Response

```json
{
    "success": true,
    "data": {}
}
```

---

# Security

- JWT Authentication
- Password Hashing using bcrypt
- Role-based Authorization
- Request Validation
- Centralized Error Handling

---

# Future Improvements

- Email Notifications
- Push Notifications
- Calendar Integration
- Forgot Password
- OTP Verification

---

# Author

Mohd Ayaan Ansari