/* ============================================
   ATTENDEASE – REAL-TIME DATA LAYER
   Handles all live Firestore listeners and
   student location broadcasting.
   ============================================ */

const RealTime = (() => {

  // Active listener unsubscribe functions
  const _listeners = {};

  // Current student GPS position (shared with lecturer map)
  let _locationWatchId = null;
  let _currentStudentId = null;

  // ==========================================
  // STUDENT DASHBOARD — live data on login
  // ==========================================

  /**
   * Load real student data from Firestore and update the dashboard.
   * Falls back to AppData if Firebase not ready.
   */
  async function loadStudentDashboard(studentId) {
    _currentStudentId = studentId;

    try {
      // 1. Fetch student profile
      const student = await FirebaseService.getStudent(studentId);
      if (student) _patchStudentData(student);

      // 2. Fetch today's classes
      const today = _todayDayName();
      const classes = await FirebaseService.getClassesForDay(today);
      if (classes && classes.length) _patchTodayClasses(classes);

      // 3. Fetch attendance summary for this month
      const yearMonth = _currentYearMonth();
      const report = await FirebaseService.getMonthlyReport(studentId, yearMonth);
      if (report) _patchAttendanceSummary(report);

      // 4. Start live listener for today's attendance status
      _listenStudentTodayAttendance(studentId);

    } catch (e) {
      console.warn('loadStudentDashboard error:', e.message);
    }
  }

  function _patchStudentData(student) {
    // Update greeting
    const greetEl = document.querySelector('.greeting-text h2');
    if (greetEl) greetEl.textContent = `Good Morning, ${student.firstName || student.name.split(' ')[0]}! 👋`;

    // Update stat boxes
    const statBoxes = document.querySelectorAll('.stat-box-value');
    if (statBoxes.length >= 3) {
      const rate = student.attendanceRate || AppData.student.attendanceRate;
      const attended = student.attended || AppData.student.attended;
      const absent = student.absent || AppData.student.absent;
      statBoxes[0].textContent = rate + '%';
      statBoxes[1].textContent = attended;
      statBoxes[2].textContent = absent;
    }
  }

  function _patchTodayClasses(classes) {
    // Update AppData so screens re-render with live data
    AppData.todayClasses = classes.map(c => ({
      ...c,
      time: `${c.schedule?.startTime || '08:00'} - ${c.schedule?.endTime || '10:00'}`,
      status: _getClassStatus(c),
      attendanceStatus: 'pending',
    }));
  }

  function _patchAttendanceSummary(report) {
    const progressFill = document.querySelector('.progress-fill');
    const rateLabel = document.querySelector('.progress-fill')?.closest('.card')
      ?.querySelector('span[style*="font-size:22px"]');

    const rate = report.total > 0
      ? Math.round((report.present / report.total) * 100)
      : 0;

    if (progressFill) progressFill.style.width = rate + '%';
    if (rateLabel) rateLabel.textContent = rate + '%';
  }

  function _listenStudentTodayAttendance(studentId) {
    // Stop previous listener
    if (_listeners.studentAttendance) {
      _listeners.studentAttendance();
      delete _listeners.studentAttendance;
    }
    if (!window._firebaseReady) return;

    const today = _todayDateString();

    _listeners.studentAttendance = window.Collections.attendance
      .where('studentId', '==', studentId)
      .where('date', '==', today)
      .onSnapshot(snap => {
        snap.docChanges().forEach(change => {
          if (change.type === 'added' || change.type === 'modified') {
            const rec = change.doc.data();
            _updateClassCardStatus(rec.classId, rec.status, rec.signedAt);
          }
        });
      }, err => console.warn('Student attendance listener error:', err.message));
  }

  function _updateClassCardStatus(classId, status, signedAt) {
    // Find the class card for this classId and update its badge
    const cards = document.querySelectorAll('.class-card');
    cards.forEach(card => {
      const subtitle = card.querySelector('.class-subtitle');
      if (subtitle && subtitle.textContent.includes(classId)) {
        const badgeEl = card.querySelector('.badge');
        if (badgeEl) {
          if (status === 'present') {
            badgeEl.className = 'badge badge-success badge-dot';
            badgeEl.textContent = 'Signed ✓';
          } else if (status === 'late') {
            badgeEl.className = 'badge badge-warning badge-dot';
            badgeEl.textContent = 'Late';
          }
        }
        // Update sign button
        const signBtn = card.querySelector('.btn-primary');
        if (signBtn && status === 'present') {
          signBtn.disabled = true;
          signBtn.innerHTML = '<i class="fas fa-check"></i> Signed';
          signBtn.style.opacity = '0.7';
        }
      }
    });
  }

  // ==========================================
  // STUDENT LOCATION BROADCASTING
  // Writes GPS position to Firestore every 5s
  // so lecturer can see it on their map
  // ==========================================

  function startLocationBroadcast(studentId, classId) {
    _currentStudentId = studentId;
    if (!navigator.geolocation) return;

    _locationWatchId = navigator.geolocation.watchPosition(
      pos => {
        const { latitude, longitude, accuracy } = pos.coords;
        _writeLocation(studentId, classId, latitude, longitude, accuracy);
      },
      err => console.warn('Location broadcast error:', err.message),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 }
    );
  }

  function stopLocationBroadcast(studentId) {
    if (_locationWatchId !== null) {
      navigator.geolocation.clearWatch(_locationWatchId);
      _locationWatchId = null;
    }
    // Remove from Firestore
    if (window._firebaseReady && studentId) {
      window.db.collection('liveLocations').doc(studentId).delete().catch(() => {});
    }
  }

  function _writeLocation(studentId, classId, lat, lng, accuracy) {
    if (!window._firebaseReady) return;
    window.db.collection('liveLocations').doc(studentId).set({
      studentId,
      classId,
      name:      AppData.student.name,
      initials:  AppData.student.initials,
      lat,
      lng,
      accuracy,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      date:      _todayDateString(),
    }, { merge: true }).catch(() => {});
  }

  // ==========================================
  // LECTURER CLASS REPORT — live listener
  // ==========================================

  function listenClassReport(classId, date, onUpdate) {
    // Stop previous
    if (_listeners.classReport) {
      _listeners.classReport();
      delete _listeners.classReport;
    }

    if (!window._firebaseReady) {
      onUpdate(AppData.adminClassAttendance);
      return;
    }

    _listeners.classReport = window.Collections.attendance
      .where('classId', '==', classId)
      .where('date', '==', date)
      .onSnapshot(snap => {
        const records = snap.docs.map(d => {
          const data = d.data();
          return {
            name:   data.studentName || data.studentId,
            id:     data.studentId,
            status: data.status,
            time:   data.signedAt
              ? new Date(data.signedAt.toDate()).toLocaleTimeString('en-KE', { hour: '2-digit', minute: '2-digit' })
              : null,
            method: data.method || null,
            lat:    data.gpsLat,
            lng:    data.gpsLng,
          };
        });
        onUpdate(records);
      }, err => {
        console.warn('Class report listener error:', err.message);
        onUpdate(AppData.adminClassAttendance);
      });
  }

  // ==========================================
  // LECTURER LIVE MAP — student locations
  // ==========================================

  function listenLiveLocations(classId, onUpdate) {
    if (_listeners.liveLocations) {
      _listeners.liveLocations();
      delete _listeners.liveLocations;
    }

    if (!window._firebaseReady) {
      onUpdate([]);
      return;
    }

    const today = _todayDateString();
    _listeners.liveLocations = window.db.collection('liveLocations')
      .where('classId', '==', classId)
      .where('date', '==', today)
      .onSnapshot(snap => {
        const locations = snap.docs.map(d => d.data());
        onUpdate(locations);
      }, err => {
        console.warn('Live locations listener error:', err.message);
        onUpdate([]);
      });
  }

  // ==========================================
  // ADMIN DASHBOARD — live stats
  // ==========================================

  function listenAdminStats(classId, date, onUpdate) {
    if (_listeners.adminStats) {
      _listeners.adminStats();
      delete _listeners.adminStats;
    }

    if (!window._firebaseReady) {
      onUpdate({ present: 6, absent: 2, late: 1, total: 9 });
      return;
    }

    _listeners.adminStats = window.Collections.attendance
      .where('classId', '==', classId)
      .where('date', '==', date)
      .onSnapshot(snap => {
        const records = snap.docs.map(d => d.data());
        const stats = {
          present: records.filter(r => r.status === 'present').length,
          absent:  records.filter(r => r.status === 'absent').length,
          late:    records.filter(r => r.status === 'late').length,
          total:   records.length,
        };
        onUpdate(stats);
      }, err => console.warn('Admin stats listener error:', err.message));
  }

  // ==========================================
  // STOP ALL LISTENERS
  // ==========================================

  function stopAll() {
    Object.values(_listeners).forEach(unsub => { try { unsub(); } catch(e) {} });
    Object.keys(_listeners).forEach(k => delete _listeners[k]);
  }

  // ==========================================
  // HELPERS
  // ==========================================

  function _todayDateString() {
    return new Date().toISOString().split('T')[0]; // "2026-05-11"
  }

  function _currentYearMonth() {
    return new Date().toISOString().slice(0, 7); // "2026-05"
  }

  function _todayDayName() {
    return ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date().getDay()];
  }

  function _getClassStatus(cls) {
    const now = new Date();
    const [startH, startM] = (cls.schedule?.startTime || '00:00').split(':').map(Number);
    const [endH,   endM]   = (cls.schedule?.endTime   || '23:59').split(':').map(Number);
    const start = startH * 60 + startM;
    const end   = endH   * 60 + endM;
    const cur   = now.getHours() * 60 + now.getMinutes();
    if (cur >= start && cur <= end) return 'ongoing';
    if (cur < start) return 'upcoming';
    return 'completed';
  }

  return {
    loadStudentDashboard,
    startLocationBroadcast,
    stopLocationBroadcast,
    listenClassReport,
    listenLiveLocations,
    listenAdminStats,
    stopAll,
  };
})();
