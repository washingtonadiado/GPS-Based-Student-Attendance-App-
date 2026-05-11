# AttendEase – Firebase Setup Guide

## Your Project
- **Project ID:** `attendance-app-3716d`
- **Console:** https://console.firebase.google.com/project/attendance-app-3716d

---

## Step 1 – Enable Firestore

1. Go to Firebase Console → **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (for development)
4. Select your region (e.g. `asia-southeast1` for Malaysia)
5. Click **Done**

---

## Step 2 – Enable Authentication

1. Go to Firebase Console → **Authentication** → **Sign-in method**
2. Enable **Email/Password**
3. Optionally enable **Google** for admin login

> Students log in with their Student ID converted to an email:
> `STU-2024-0042` → `stu-2024-0042@attendance-app-3716d.edu`

---

## Step 3 – Enable Storage (for report downloads)

1. Go to Firebase Console → **Storage**
2. Click **Get started** → **Start in test mode**
3. Choose the same region as Firestore

---

## Step 4 – Seed the Database

After opening the app in a browser, open the browser **DevTools Console** and run:

```javascript
FirebaseService.seedDatabase()
```

This creates:
- 2 sample students
- 1 sample lecturer
- 4 sample classes with GPS coordinates

---

## Step 5 – Deploy Security Rules

Install Firebase CLI if you haven't:

```bash
npm install -g firebase-tools
firebase login
firebase init firestore
```

Then deploy:

```bash
firebase deploy --only firestore:rules
firebase deploy --only firestore:indexes
```

---

## Firestore Data Structure

```
attendance-app-3716d (project)
│
├── students/
│   └── STU-2024-0042/
│       ├── name: "Ahmad Faiz"
│       ├── email: "ahmad.faiz@university.edu.my"
│       ├── program: "Computer Science"
│       ├── year: 3
│       ├── faculty: "Faculty of Computing"
│       └── enrolledClasses: ["CLS001", "CLS002", ...]
│
├── classes/
│   └── CLS001/
│       ├── code: "CS301"
│       ├── name: "Data Structures & Algorithms"
│       ├── lecturerId: "LEC001"
│       ├── room: "Block A, Room 204"
│       ├── gpsLat: 3.1390
│       ├── gpsLng: 101.6869
│       ├── gpsRadius: 50  (metres)
│       └── schedule: { day, startTime, endTime }
│
├── attendance/
│   └── CLS001_2026-05-11_STU-2024-0042/
│       ├── classId: "CLS001"
│       ├── studentId: "STU-2024-0042"
│       ├── date: "2026-05-11"
│       ├── status: "present"
│       ├── signedAt: <timestamp>
│       ├── gpsLat: 3.1391
│       ├── gpsLng: 101.6870
│       ├── distance: 12  (metres from classroom)
│       ├── method: "GPS+Biometric"
│       └── verified: true
│
├── reports/
│   └── STU-2024-0042_2026-05/
│       ├── studentId: "STU-2024-0042"
│       ├── yearMonth: "2026-05"
│       ├── present: 18
│       ├── absent: 2
│       ├── late: 1
│       ├── total: 21
│       └── subjects: { CLS001: { present, absent, late, total } }
│
└── lecturers/
    └── LEC001/
        ├── name: "Dr. Nurul Ain"
        ├── email: "nurul.ain@university.edu.my"
        └── classes: ["CLS001", "CLS002"]
```

---

## How GPS Attendance Works (Flow)

```
Student opens GPS screen
        ↓
App calls navigator.geolocation.getCurrentPosition()
        ↓
FirebaseService.isInsideClassroom(studentLat, studentLng, classLat, classLng, 50m)
        ↓
  Inside range?
  YES → Show "Sign Attendance" button (enabled)
  NO  → Show "Outside Range" screen (button disabled)
        ↓
Student taps "Sign Attendance" → Biometric prompt
        ↓
Biometric verified → FirebaseService.signAttendance({ classId, studentId, date, gps... })
        ↓
Firestore writes to /attendance/{classId}_{date}_{studentId}
        ↓
Report counters updated via merge write on /reports/{studentId}_{yearMonth}
```

---

## Composite Indexes Required

These are already in `firestore.indexes.json`. Deploy with:

```bash
firebase deploy --only firestore:indexes
```

| Collection | Fields | Purpose |
|---|---|---|
| attendance | studentId ASC, date DESC | Student history |
| attendance | classId ASC, date ASC | Lecturer class view |
| attendance | studentId + classId + date | Per-subject report |
| reports | studentId ASC, yearMonth DESC | Report list |
| classes | lecturerId + schedule.startTime | Lecturer schedule |
