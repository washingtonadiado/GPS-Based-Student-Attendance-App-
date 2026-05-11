/* ============================================
   ATTENDEASE - FIREBASE INITIALIZER
   Handles connection, retry, and status reporting.
   Must be loaded AFTER Firebase SDKs.
   ============================================ */

var FirebaseInit = (function() {

  var _status = 'pending'; // 'pending' | 'connected' | 'demo'
  var _callbacks = [];

  var CONFIG = {
    apiKey:            "AIzaSyCnEKIci3wkj_BJq0Z8Zk9A7rbqD66vG0A",
    authDomain:        "attendance-app-3716d.firebaseapp.com",
    databaseURL:       "https://attendance-app-3716d-default-rtdb.firebaseio.com",
    projectId:         "attendance-app-3716d",
    storageBucket:     "attendance-app-3716d.firebasestorage.app",
    messagingSenderId: "971382390040",
    appId:             "1:971382390040:web:4153362bb0a63bdd3ab26d",
    measurementId:     "G-HFM17TDSJH"
  };

  function init() {
    window._firebaseReady = false;

    if (typeof firebase === 'undefined') {
      console.warn('[AttendEase] Firebase SDK not loaded - demo mode');
      _status = 'demo';
      _notify();
      return;
    }

    try {
      // Prevent double-init
      if (firebase.apps.length === 0) {
        firebase.initializeApp(CONFIG);
      }

      window.db   = firebase.firestore();
      window.auth = firebase.auth();

      window.Collections = {
        students:      window.db.collection('students'),
        classes:       window.db.collection('classes'),
        attendance:    window.db.collection('attendance'),
        reports:       window.db.collection('reports'),
        lecturers:     window.db.collection('lecturers'),
        userRoles:     window.db.collection('userRoles'),
        liveLocations: window.db.collection('liveLocations'),
      };

      // Enable offline persistence
      window.db.enablePersistence({ synchronizeTabs: true })
        .catch(function() {}); // ignore errors silently

      window._firebaseReady = true;
      _status = 'connected';
      console.log('[AttendEase] Firebase connected - project: attendance-app-3716d');

    } catch (err) {
      console.error('[AttendEase] Firebase init error:', err.message);
      _status = 'demo';
    }

    _notify();
  }

  function _notify() {
    _callbacks.forEach(function(cb) {
      try { cb(_status); } catch(e) {}
    });
  }

  function onReady(callback) {
    if (_status !== 'pending') {
      callback(_status);
    } else {
      _callbacks.push(callback);
    }
  }

  function getStatus() { return _status; }

  function isConnected() { return _status === 'connected'; }

  // Run immediately
  init();

  return { onReady: onReady, getStatus: getStatus, isConnected: isConnected };

})();
