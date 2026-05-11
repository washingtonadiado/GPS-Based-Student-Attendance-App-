/* ============================================
   ATTENDEASE – FIREBASE SERVICE LAYER
   All methods are guarded — if Firebase is not
   available the app runs on local mock data.
   ============================================ */

const FirebaseService = {

  get ready() { return !!window._firebaseReady; },

  _noFirebase() {
    console.warn("FirebaseService: Firebase not available – using demo data");
    return null;
  },

  // ==========================================
  // AUTH
  // ==========================================
  async signIn(studentId, password) {
    if (!this.ready) return this._noFirebase();
    // JKUAT student email: washington.adiado@students.jkuat.ac.ke
    // studentId format: SCT221-0042/2022 → stored as email directly
    const email = studentId.includes('@')
      ? studentId
      : `${studentId.toLowerCase().replace(/[^a-z0-9]/g, '.')}@students.jkuat.ac.ke`;
    const cred = await window.auth.signInWithEmailAndPassword(email, password);
    return cred.user;
  },

  async signInLecturer(email, password) {
    if (!this.ready) return this._noFirebase();
    // JKUAT staff email: oyugi@jkuat.ac.ke
    const resolvedEmail = email.includes('@') ? email : `${email}@jkuat.ac.ke`;
    const cred = await window.auth.signInWithEmailAndPassword(resolvedEmail, password);
    return cred.user;
  },

  async signOut() {
    if (!this.ready) return;
    await window.auth.signOut();
  },

  onAuthChange(callback) {
    if (!this.ready) return () => {};
    return window.auth.onAuthStateChanged(callback);
  },

  // ==========================================
  // STUDENTS
  // ==========================================
  async getStudent(studentId) {
    if (!this.ready) return AppData.student;
    const doc = await window.Collections.students.doc(studentId).get();
    if (!doc.exists) throw new Error("Student not found");
    return { id: doc.id, ...doc.data() };
  },

  async createStudent(studentId, data) {
    if (!this.ready) return this._noFirebase();
    await window.Collections.students.doc(studentId).set({
      ...data,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    });
  },

  // ==========================================
  // CLASSES
  // ==========================================
  async getClassesForDay(day) {
    if (!this.ready) return AppData.todayClasses;
    const snap = await window.Collections.classes
      .where("schedule.day", "==", day)
      .orderBy("schedule.startTime")
      .get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  async getClassesByLecturer(lecturerId) {
    if (!this.ready) return AppData.todayClasses;
    const snap = await window.Collections.classes
      .where("lecturerId", "==", lecturerId)
      .get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  // ==========================================
  // ATTENDANCE
  // ==========================================
  async signAttendance({ classId, studentId, date, gpsLat, gpsLng, distance, method }) {
    if (!this.ready) {
      console.log("Demo mode: attendance signed locally", { classId, studentId, date });
      return true;
    }
    const docId = `${classId}_${date}_${studentId}`;
    await window.Collections.attendance.doc(docId).set({
      classId, studentId, date,
      status:    "present",
      signedAt:  firebase.firestore.FieldValue.serverTimestamp(),
      gpsLat, gpsLng, distance, method,
      verified:  true,
      proxyFlag: false,
    });
    await this.updateAttendanceSummary(studentId, classId, date, "present");
    return true;
  },

  async hasSignedToday(classId, studentId, date) {
    if (!this.ready) return false;
    const docId = `${classId}_${date}_${studentId}`;
    const doc   = await window.Collections.attendance.doc(docId).get();
    return doc.exists && doc.data().status === "present";
  },

  async getStudentAttendance(studentId, limitCount = 30) {
    if (!this.ready) return AppData.attendanceLogs;
    const snap = await window.Collections.attendance
      .where("studentId", "==", studentId)
      .orderBy("date", "desc")
      .limit(limitCount)
      .get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  async getClassAttendance(classId, date) {
    if (!this.ready) return AppData.adminClassAttendance;
    const snap = await window.Collections.attendance
      .where("classId", "==", classId)
      .where("date",    "==", date)
      .get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  listenToClassAttendance(classId, date, callback) {
    if (!this.ready) { callback(AppData.adminClassAttendance); return () => {}; }
    return window.Collections.attendance
      .where("classId", "==", classId)
      .where("date",    "==", date)
      .onSnapshot(snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
  },

  // ==========================================
  // REPORTS
  // ==========================================
  async getMonthlyReport(studentId, yearMonth) {
    if (!this.ready) return AppData.reports[0] || null;
    const doc = await window.Collections.reports.doc(`${studentId}_${yearMonth}`).get();
    return doc.exists ? { id: doc.id, ...doc.data() } : null;
  },

  async getAllReports(studentId) {
    if (!this.ready) return AppData.reports;
    const snap = await window.Collections.reports
      .where("studentId", "==", studentId)
      .orderBy("yearMonth", "desc")
      .get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  async updateAttendanceSummary(studentId, classId, date, status) {
    if (!this.ready) return;
    const yearMonth = date.slice(0, 7);
    const docId     = `${studentId}_${yearMonth}`;
    const inc       = firebase.firestore.FieldValue.increment(1);
    await window.Collections.reports.doc(docId).set({
      studentId, yearMonth,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      [`subjects.${classId}.${status}`]: inc,
      [`subjects.${classId}.total`]:     inc,
      [status]: inc,
      total:    inc,
    }, { merge: true });
  },

  // ==========================================
  // LECTURERS
  // ==========================================
  async getLecturer(lecturerId) {
    if (!this.ready) return { id: lecturerId, name: "Mr. Oyugi", faculty: "Faculty of Science" };
    const doc = await window.Collections.lecturers.doc(lecturerId).get();
    if (!doc.exists) throw new Error("Lecturer not found");
    return { id: doc.id, ...doc.data() };
  },

  // ==========================================
  // GPS HELPERS
  // ==========================================
  calculateDistance(lat1, lng1, lat2, lng2) {
    const R    = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a    = Math.sin(dLat/2)**2 +
                 Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) *
                 Math.sin(dLng/2)**2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
  },

  isInsideClassroom(sLat, sLng, cLat, cLng, radius) {
    const distance = this.calculateDistance(sLat, sLng, cLat, cLng);
    return { inside: distance <= radius, distance };
  },

  getCurrentPosition() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) { reject(new Error("Geolocation not supported")); return; }
      navigator.geolocation.getCurrentPosition(
        pos => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: pos.coords.accuracy }),
        err => reject(new Error(err.message)),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    });
  },

  // ==========================================
  // SEED DATABASE (run once from DevTools)
  // ==========================================
  async seedDatabase() {
    if (!this.ready) { console.error("Firebase not connected – cannot seed"); return; }
    console.log("🌱 Seeding Firestore…");

    const students = [
      { id:"STU-2024-0042", name:"Washington Adiado",    email:"washington.adiado@students.jkuat.ac.ke",    program:"Computer Science", year:3, semester:6, faculty:"Faculty of Science", enrolledClasses:["CLS001","CLS002","CLS003","CLS004"] },
      { id:"STU-2024-0043", name:"Grace Wanjiku",   email:"grace.wanjiku@students.jkuat.ac.ke",   program:"Computer Science", year:3, semester:6, faculty:"Faculty of Science", enrolledClasses:["CLS001","CLS002","CLS003","CLS004"] },
    ];
    for (const s of students) {
      await window.Collections.students.doc(s.id).set({ ...s, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
      console.log("  ✅ Student:", s.id);
    }

    await window.Collections.lecturers.doc("LEC001").set({ name:"Mr. Oyugi", email:"oyugi@jkuat.ac.ke", faculty:"Faculty of Science", classes:["CLS001","CLS002","CLS003","CLS004"] });
    console.log("  ✅ Lecturer: LEC001");

    const classes = [
      { id:"CLS001", code:"SCT 2301", name:"Data Structures & Algorithms",  lecturerId:"LEC001", room:"SCB Block, Room 204", building:"Faculty of Science", gpsLat:-1.0916, gpsLng:37.0144, gpsRadius:100, schedule:{day:"Monday",startTime:"08:00",endTime:"10:00"}, signInWindowMinutes:30 },
      { id:"CLS002", code:"SCT 2302", name:"Database Management Systems",   lecturerId:"LEC001", room:"SCB Block, Lab 101",  building:"Faculty of Science", gpsLat:-1.0920, gpsLng:37.0148, gpsRadius:100, schedule:{day:"Monday",startTime:"10:30",endTime:"12:30"}, signInWindowMinutes:30 },
      { id:"CLS003", code:"SCT 2303", name:"Software Engineering",          lecturerId:"LEC001", room:"SCB Block, Room 301", building:"Faculty of Science", gpsLat:-1.0912, gpsLng:37.0150, gpsRadius:100, schedule:{day:"Monday",startTime:"14:00",endTime:"16:00"}, signInWindowMinutes:30 },
      { id:"CLS004", code:"SCT 2304", name:"Computer Networks",             lecturerId:"LEC001", room:"SCB Block, Room 105", building:"Faculty of Science", gpsLat:-1.0908, gpsLng:37.0140, gpsRadius:100, schedule:{day:"Monday",startTime:"16:30",endTime:"18:00"}, signInWindowMinutes:30 },
    ];
    for (const c of classes) {
      await window.Collections.classes.doc(c.id).set({ ...c, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
      console.log("  ✅ Class:", c.id, "–", c.name);
    }
    console.log("🎉 Database seeded! Check Firebase Console → Firestore.");
  },
};

