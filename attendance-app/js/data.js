/* ============================================
   ATTENDEASE - MOCK DATA
   University: Jomo Kenyatta University of
               Agriculture and Technology (JKUAT)
   ============================================ */

const AppData = {

  // ---- UNIVERSITY ----
  university: {
    name:      "Jomo Kenyatta University of Agriculture and Technology",
    shortName: "JKUAT",
    location:  "Juja, Kiambu County, Kenya",
    website:   "www.jkuat.ac.ke",
    studentEmailDomain:  "students.jkuat.ac.ke",
    staffEmailDomain:    "jkuat.ac.ke",
  },

  // ---- STUDENT ----
  student: {
    id:             "SCT221-0042/2022",
    name:           "Washington Adiado",
    firstName:      "Washington",
    email:          "washington.adiado@students.jkuat.ac.ke",
    program:        "Bachelor of Science in Computer Technology",
    year:           3,
    semester:       6,
    faculty:        "Faculty of Science",
    department:     "Department of Computing",
    initials:       "WA",
    attendanceRate: 87,
    totalClasses:   48,
    attended:       42,
    absent:         6,
    late:           3,
  },

  // ---- LECTURER ----
  lecturer: {
    id:         "LEC001",
    name:       "Mr. Oyugi",
    fullName:   "Mr. Oyugi",
    email:      "oyugi@jkuat.ac.ke",
    faculty:    "Faculty of Science",
    department: "Department of Computing",
    office:     "SCB Block, Room 402",
    initials:   "OY",
  },

  // ---- TODAY'S CLASSES (JKUAT GPS coords - Juja Campus) ----
  todayClasses: [
    {
      id:               "CLS001",
      code:             "SCT 2301",
      name:             "Data Structures & Algorithms",
      lecturer:         "Mr. Oyugi",
      lecturerEmail:    "oyugi@jkuat.ac.ke",
      room:             "SCB Block, Room 204",
      building:         "Science Complex Block",
      time:             "08:00 - 10:00",
      duration:         "2 hours",
      status:           "ongoing",
      attendanceStatus: "not_signed",
      gpsLat:           -1.0916,
      gpsLng:           37.0144,
      radius:           100,
    },
    {
      id:               "CLS002",
      code:             "SCT 2302",
      name:             "Database Management Systems",
      lecturer:         "Mr. Oyugi",
      lecturerEmail:    "oyugi@jkuat.ac.ke",
      room:             "SCB Block, Lab 101",
      building:         "Science Complex Block",
      time:             "10:30 - 12:30",
      duration:         "2 hours",
      status:           "upcoming",
      attendanceStatus: "pending",
      gpsLat:           -1.0920,
      gpsLng:           37.0148,
      radius:           100,
    },
    {
      id:               "CLS003",
      code:             "SCT 2303",
      name:             "Software Engineering",
      lecturer:         "Mr. Oyugi",
      lecturerEmail:    "oyugi@jkuat.ac.ke",
      room:             "SCB Block, Room 301",
      building:         "Science Complex Block",
      time:             "14:00 - 16:00",
      duration:         "2 hours",
      status:           "upcoming",
      attendanceStatus: "pending",
      gpsLat:           -1.0912,
      gpsLng:           37.0150,
      radius:           100,
    },
    {
      id:               "CLS004",
      code:             "SCT 2304",
      name:             "Computer Networks",
      lecturer:         "Mr. Oyugi",
      lecturerEmail:    "oyugi@jkuat.ac.ke",
      room:             "SCB Block, Room 105",
      building:         "Science Complex Block",
      time:             "16:30 - 18:00",
      duration:         "1.5 hours",
      status:           "upcoming",
      attendanceStatus: "pending",
      gpsLat:           -1.0908,
      gpsLng:           37.0140,
      radius:           100,
    },
  ],

  // ---- WEEKLY SCHEDULE ----
  weekDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],

  // ---- ATTENDANCE LOGS ----
  attendanceLogs: [
    { date: "2026-05-11", class: "SCT 2301", status: "present", time: "08:03", method: "GPS + Biometric" },
    { date: "2026-05-10", class: "SCT 2302", status: "present", time: "10:32", method: "GPS + Biometric" },
    { date: "2026-05-09", class: "SCT 2303", status: "absent",  time: null,    method: null },
    { date: "2026-05-08", class: "SCT 2304", status: "present", time: "16:31", method: "GPS + Biometric" },
    { date: "2026-05-07", class: "SCT 2301", status: "late",    time: "08:18", method: "GPS + Biometric" },
    { date: "2026-05-06", class: "SCT 2302", status: "present", time: "10:29", method: "GPS + Biometric" },
    { date: "2026-05-05", class: "SCT 2303", status: "present", time: "14:01", method: "GPS + Biometric" },
  ],

  // ---- MONTHLY ATTENDANCE DOTS ----
  monthDots: [
    "present","present","holiday","present","present",
    "present","absent","present","present","present",
    "holiday","present","present","late","present",
    "present","present","absent","present","present",
    "holiday","present","present","present","present",
    "present","absent","present","present","present",
    "holiday",
  ],

  // ---- WEEKLY CHART DATA ----
  weeklyChart: [
    { day: "Mon", value: 100, label: "4/4" },
    { day: "Tue", value: 75,  label: "3/4" },
    { day: "Wed", value: 100, label: "4/4" },
    { day: "Thu", value: 50,  label: "2/4" },
    { day: "Fri", value: 100, label: "4/4" },
    { day: "Sat", value: 0,   label: "0/0" },
    { day: "Sun", value: 0,   label: "0/0" },
  ],

  // ---- SUBJECT ATTENDANCE ----
  subjectAttendance: [
    { code: "SCT 2301", name: "Data Structures",    attended: 14, total: 16, rate: 87.5, color: "#22c55e" },
    { code: "SCT 2302", name: "Database Systems",   attended: 15, total: 16, rate: 93.8, color: "#16a34a" },
    { code: "SCT 2303", name: "Software Eng.",      attended: 11, total: 16, rate: 68.8, color: "#f59e0b" },
    { code: "SCT 2304", name: "Computer Networks",  attended: 13, total: 16, rate: 81.3, color: "#3b82f6" },
  ],

  // ---- REPORTS ----
  reports: [
    {
      id:        "RPT001",
      title:     "May 2026 Attendance",
      type:      "monthly",
      date:      "May 2026",
      generated: "2026-05-11",
      present:   18,
      absent:    2,
      late:      1,
      rate:      85.7,
    },
    {
      id:        "RPT002",
      title:     "April 2026 Attendance",
      type:      "monthly",
      date:      "April 2026",
      generated: "2026-04-30",
      present:   22,
      absent:    3,
      late:      2,
      rate:      81.5,
    },
    {
      id:        "RPT003",
      title:     "Week 18 Report",
      type:      "weekly",
      date:      "May 4-10, 2026",
      generated: "2026-05-10",
      present:   16,
      absent:    1,
      late:      1,
      rate:      88.9,
    },
  ],

  // ---- ADMIN: CLASS ATTENDANCE (JKUAT student names) ----
  adminClassAttendance: [
    { name: "Washington Adiado",  id: "SCT221-0042", status: "present", time: "08:03", method: "GPS+Bio" },
    { name: "Grace Wanjiku",      id: "SCT221-0043", status: "present", time: "08:05", method: "GPS+Bio" },
    { name: "Brian Otieno",       id: "SCT221-0044", status: "late",    time: "08:22", method: "GPS+Bio" },
    { name: "Faith Muthoni",      id: "SCT221-0045", status: "absent",  time: null,    method: null },
    { name: "Kevin Kamau",        id: "SCT221-0046", status: "present", time: "08:01", method: "GPS+Bio" },
    { name: "Mercy Njeri",        id: "SCT221-0047", status: "present", time: "08:07", method: "GPS+Bio" },
    { name: "Dennis Kipchoge",    id: "SCT221-0048", status: "absent",  time: null,    method: null },
    { name: "Lydia Achieng",      id: "SCT221-0049", status: "present", time: "08:04", method: "GPS+Bio" },
    { name: "Samuel Mwangi",      id: "SCT221-0050", status: "present", time: "08:09", method: "GPS+Bio" },
    { name: "Esther Chebet",      id: "SCT221-0051", status: "late",    time: "08:19", method: "GPS+Bio" },
  ],

  // ---- FIREBASE STRUCTURE (for display) ----
  firebaseCollections: {
    students:   "students/{studentId}",
    classes:    "classes/{classId}",
    attendance: "attendance/{classId_date_studentId}",
    reports:    "reports/{studentId_yearMonth}",
    lecturers:  "lecturers/{lecturerId}",
  },
};
