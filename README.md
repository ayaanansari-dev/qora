# QORA - Doctor Appointment Booking System

A full-stack **Doctor Appointment Booking System** built using **Node.js**, **Express.js**, **MySQL**, **Sequelize ORM**, **JWT Authentication**, and **React Native (TypeScript)**.

---

# Repository

GitHub Repository

**https://github.com/ayaanansari-dev/qora**

---

# Live Backend

**https://qora-1mqf.onrender.com**

---

# Tech Stack

## Backend

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT Authentication
- bcrypt
- Joi Validation

## Mobile Application

- React Native
- TypeScript
- React Navigation
- Axios
- AsyncStorage

---

# Features

## Authentication

- Doctor Login
- Patient Login
- JWT Authentication
- Role-based Authorization
- Auto Login using AsyncStorage
- Logout

---

# Doctor Module

## Profile

- View Profile
- Update Profile

## Availability Management

- Create Availability Slot
- View Availability Slots
- Update Availability Slot
- Delete Availability Slot

## Appointments

- View Booked Appointments
- Infinite Scrolling
- Pull-to-Refresh

---

# Patient Module

## Doctor Search

- Search by Doctor Name
- Filter by Specialization
- Filter by Available Date
- Pagination
- Infinite Scrolling

## Doctor Details

- View Doctor Information
- View Available Slots

## Appointment

- Book Appointment
- Cancel Appointment
- View Appointment History

## Profile

- View Profile
- Update Profile

---

# Project Structure

```
QORA
│
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── services
│   │   ├── validators
│   │   ├── seeders
│   │   ├── utils
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── README.md
│
├── QoraApp
│   ├── src
│   │   ├── api
│   │   ├── constants
│   │   ├── context
│   │   ├── navigation
│   │   └── screens
│   │
│   ├── package.json
│   └── README.md
│
└── README.md
```

---

# Backend Setup

Clone the repository

```bash
git clone https://github.com/ayaanansari-dev/qora.git

cd qora/backend
```

Install dependencies

```bash
npm install
```

Create `.env`

```env
PORT=5000

DB_HOST=your_database_host
DB_PORT=3306
DB_NAME=your_database_name
DB_USER=your_database_username
DB_PASSWORD=your_database_password

JWT_SECRET=your_secret_key
```

Run the backend

```bash
npm run dev
```

---

# Database Setup

1. Create a MySQL database.

2. Update the `.env` file with your database credentials.

3. Install dependencies.

```bash
npm install
```

4. Start the backend.

```bash
npm run dev
```

---

# Seed Execution

Run the database seeders.

```bash
node src/seeders/index.js
```

This generates the sample Doctor and Patient records required for testing.

---

# React Native Setup

```bash
cd QoraApp

npm install
```

Run Android

```bash
npx react-native run-android
```

Run iOS

```bash
npx react-native run-ios
```

---

# Test Login Credentials

## Doctor

Email

```
doctor1@qora.com
```

Password

```
password123
```

---

## Patient

Email

```
patient1@qora.com
```

Password

```
password123
```


---

# API Endpoints

## Authentication

| Method | Endpoint |
|----------|--------------------------|
| POST | /api/auth/login |

---

## Doctor

| Method | Endpoint |
|----------|-----------------------------|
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

# Authentication

All protected endpoints require

```
Authorization: Bearer <JWT_TOKEN>
```

---

# Validation

Implemented using **Joi**.

Validation includes

- Email
- Password
- Phone Number
- Availability Slot
- Appointment Booking
- Route Parameters
- Query Parameters

---

# Error Handling

Centralized error middleware returns meaningful responses.

Example

```json
{
    "success": false,
    "message": "Availability slot already exists"
}
```

---

# Request Logging

Every API request is logged.

Example

```
GET /api/doctors/profile

Status: 200

Time: 42 ms
```

---

# Pagination

Supported APIs

- Doctor Search
- Availability
- Doctor Appointments
- Patient Appointments

Example

```
?page=1&limit=10
```

---

# Doctor Search

Supports filtering by

- Doctor Name
- Specialization
- Available Date

Example

```
GET /api/doctors/search?name=John&specialization=Cardiologist&availableDate=2026-08-10&page=1&limit=10
```

---

# React Native Features

## Doctor

- Login
- Dashboard
- Update Profile
- Availability CRUD
- Appointment List
- Infinite Scrolling
- Pull-to-Refresh

## Patient

- Login
- Dashboard
- Search Doctors
- Filters
- Pagination
- Infinite Scrolling
- Doctor Details
- Book Appointment
- Cancel Appointment
- Appointment History
- Update Profile

---

# API Documentation

Postman Collection

```
backend/My Collection.postman_collection.json
```

---

# Android APK

The Android APK is attached with the submission email for testing.

---

# Security

- JWT Authentication
- Password Hashing (bcrypt)
- Protected Routes
- Role-Based Authorization
- Request Validation
- Centralized Error Handling

---

# Assumptions

- One appointment can be booked for one availability slot.
- Doctors cannot create duplicate availability slots.
- Only available slots can be booked.
- Cancelled appointments remain in appointment history.
- Patients can only manage their own appointments.
- Doctors can only manage their own availability slots.

---

# Future Improvements

- Push Notifications
- Email Notifications
- Calendar Integration
- Profile Pictures
- Doctor Ratings & Reviews
- Real-time Appointment Updates
- Forgot Password
- OTP Verification

---

# Author

**Mohd Ayaan Ansari**

Email: ayaan.it12@gmail.com

GitHub: https://github.com/ayaanansari-dev