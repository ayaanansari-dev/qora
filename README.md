# QORA - Doctor Appointment Booking System

A full-stack Doctor Appointment Booking System built with **Node.js, Express, MySQL, Sequelize, JWT Authentication**, and **React Native (TypeScript)**.

---

# Features

## Authentication

- Doctor Registration
- Patient Registration
- Login
- JWT Authentication
- Role-based Authorization
- Auto Login using AsyncStorage
- Logout

---

# Doctor Features

## Profile

- View Profile
- Update Profile

## Availability Management

- Create Availability Slot
- View Slots
- Update Slot
- Delete Slot

## Appointments

- View Patient Appointments
- Infinite Scrolling
- Pull to Refresh

---

# Patient Features

## Doctor Search

- Search by Name
- Filter by Specialization
- Filter by Available Date
- Pagination
- Infinite Scrolling

## Doctor Details

- View Doctor Profile
- View Available Slots

## Appointment

- Book Appointment
- Cancel Appointment
- View Appointment History

## Profile

- View Profile
- Update Profile

---

# Tech Stack

## Backend

- Node.js
- Express.js
- Sequelize ORM
- MySQL
- JWT
- bcrypt
- Joi Validation

## Frontend

- React Native
- TypeScript
- React Navigation
- Axios
- AsyncStorage

---

# Project Structure

```
backend/
│
├── src
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   ├── validations
│   ├── utils
│   ├── app.js
│   └── server.js
│
└── package.json
```

```
QoraApp/
│
├── src
│   ├── api
│   ├── components
│   ├── constants
│   ├── context
│   ├── navigation
│   ├── screens
│   │
│   ├── doctor
│   └── patient
│
└── App.tsx
```

---

# Backend Installation

```bash
git clone <repository>

cd backend

npm install
```

Create `.env`

```env
PORT=5000

DB_HOST=

DB_PORT=

DB_NAME=

DB_USER=

DB_PASSWORD=

JWT_SECRET=
```

Run

```bash
npm run dev
```

---

# React Native Installation

```bash
cd QoraApp

npm install
```

Android

```bash
npx react-native run-android
```

iOS

```bash
npx react-native run-ios
```

---

# API Endpoints

## Authentication

| Method | Endpoint | Access |
|----------|----------------------|---------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |

---

## Doctor

| Method | Endpoint |
|----------|------------------------------|
| GET | /api/doctors/profile |
| PUT | /api/doctors/profile |
| GET | /api/doctors/search |
| GET | /api/doctors/:id |

---

## Availability

| Method | Endpoint |
|----------|-----------------------------|
| POST | /api/availability |
| GET | /api/availability |
| PUT | /api/availability/:id |
| DELETE | /api/availability/:id |

---

## Appointment

| Method | Endpoint |
|----------|----------------------------------------|
| POST | /api/appointments |
| PATCH | /api/appointments/:id/cancel |
| GET | /api/appointments/doctor |
| GET | /api/appointments/patient |

---

## Patient

| Method | Endpoint |
|----------|------------------------------|
| GET | /api/patients/profile |
| PUT | /api/patients/profile |

---

# Authentication

All protected APIs require:

```
Authorization: Bearer <JWT_TOKEN>
```

---

# Validation

The backend validates requests using Joi.

Examples include:

- Email
- Password
- Phone
- Availability Slots
- Appointment Requests

---

# Error Handling

Centralized Error Middleware

Example response

```json
{
    "success": false,
    "message": "Availability slot already exists"
}
```

---

# Logging

Every incoming request is logged.

Example

```
GET /api/doctors/profile

POST /api/appointments

Status: 200

Time: 42 ms
```

---

# Pagination

Supported APIs

```
GET /api/doctors/search

GET /api/appointments/doctor

GET /api/appointments/patient

GET /api/availability
```

Query Parameters

```
?page=1

?limit=10
```

---

# Doctor Search

Supports

```
name

specialization

availableDate

page

limit
```

Example

```
/api/doctors/search?name=John&specialization=Cardiologist&availableDate=2026-08-10&page=1&limit=10
```

---

# Frontend Features

## Doctor

- Login
- Dashboard
- Update Profile
- Availability CRUD
- Appointment List
- Infinite Scroll
- Pull to Refresh

## Patient

- Login
- Dashboard
- Search Doctors
- Filters
- Pagination
- Doctor Details
- Book Appointment
- Appointment History
- Cancel Appointment
- Update Profile

---

# Security

- Password Hashing using bcrypt
- JWT Authentication
- Protected Routes
- Role Based Access
- Request Validation

---

# Assumptions

- One appointment per availability slot.
- Doctors cannot create duplicate availability slots.
- Only available slots can be booked.
- Cancelled appointments remain in history.
- Patients can only cancel their own appointments.
- Doctors can only manage their own availability.

---

# Future Improvements

- Push Notifications
- Email Notifications
- Calendar Integration
- Profile Images
- Ratings & Reviews
- Real-time Appointment Updates
- Forgot Password
- OTP Verification

---

# Author

Mohd Ayaan Ansari

```