# QORA Mobile App

React Native mobile application for the QORA Doctor Appointment Booking System.

Built using

- React Native
- TypeScript
- React Navigation
- Axios
- AsyncStorage

---

# Requirements

- Node.js 18+
- Java 17+
- Android Studio
- Android SDK
- React Native CLI

---

# Installation

```bash
cd QoraApp

npm install
```

---

# Run Android

```bash
npx react-native run-android
```

---

# Run iOS

```bash
npx react-native run-ios
```

---

# Project Structure

```
src
│
├── api
│
├── components
│
├── constants
│
├── context
│
├── navigation
│
├── screens
│   │
│   ├── auth
│   │
│   ├── doctor
│   │
│   └── patient
│
└── utils
```

---

# Features

## Authentication

- Login
- Auto Login
- Logout
- Role Based Navigation

---

# Doctor Module

## Dashboard

- Navigation Cards

## Profile

- View Profile
- Update Profile

## Availability

- Create Slot
- Update Slot
- Delete Slot
- View Slots
- Infinite Scroll
- Pull To Refresh

## Appointments

- View Patient Appointments
- Infinite Scroll
- Pull To Refresh

---

# Patient Module

## Dashboard

Quick navigation to

- Search Doctors
- My Appointments
- Profile

---

## Search Doctors

Search using

- Doctor Name
- Specialization
- Available Date

Supports

- Pagination
- Infinite Scroll
- Pull To Refresh

---

## Doctor Details

Displays

- Doctor Information
- Available Slots

---

## Appointment

- Book Appointment
- Cancel Appointment
- View Appointment History

---

## Patient Profile

- View Profile
- Update Profile

---

# API Configuration

Update

```
src/api/axios.ts
```

Base URL

```ts
const BASE_URL = "http://YOUR_LOCAL_IP:5000/api";
```

Example

```ts
const BASE_URL = "http://192.168.1.5:5000/api";
```

---

# State Management

Current implementation uses

- React Hooks
- Context API
- AsyncStorage

---

# Navigation

Authentication Flow

```
Login

↓

Doctor Dashboard

or

Patient Dashboard
```

---

# Doctor Navigation

```
Dashboard

↓

Availability

↓

Appointments

↓

Profile
```

---

# Patient Navigation

```
Dashboard

↓

Search Doctors

↓

Doctor Details

↓

Book Appointment

↓

My Appointments

↓

Profile
```

---

# Packages Used

- @react-navigation/native
- @react-navigation/native-stack
- axios
- @react-native-async-storage/async-storage
- @react-native-picker/picker
- @react-native-community/datetimepicker

---

# UI Features

- Dark Mode Support
- Infinite Scrolling
- Pull To Refresh
- Modal Forms
- Loading Indicators
- Responsive Layout
- Clean Navigation

---

# Future Improvements

- Push Notifications
- Calendar Sync
- Profile Pictures
- Doctor Ratings
- Appointment Reminders
- Offline Support

---

# Author

Mohd Ayaan Ansari