/* ============================================
   ATTENDEASE - AUTH UI CONTROLLER
   Sign In + Create Account (Student & Lecturer)
   Works in both Firebase-connected and demo mode.
   ============================================ */

var AuthUI = (function() {

  var _signInRole = 'student';
  var _regRole    = 'student';
  var _authListenerAttached = false;

  // ==========================================
  // TAB SWITCHING
  // ==========================================
  function showTab(tab) {
    var signinPanel   = document.getElementById('panel-signin');
    var registerPanel = document.getElementById('panel-register');
    var tabSignin     = document.getElementById('tab-signin');
    var tabRegister   = document.getElementById('tab-register');
    if (!signinPanel || !registerPanel) return;

    _removeAlert();

    if (tab === 'signin') {
      signinPanel.style.display   = 'block';
      registerPanel.style.display = 'none';
      if (tabSignin) {
        tabSignin.style.background = 'white';
        tabSignin.style.color      = '#15803d';
        tabSignin.style.fontWeight = '700';
        tabSignin.style.boxShadow  = '0 1px 3px rgba(0,0,0,0.08)';
      }
      if (tabRegister) {
        tabRegister.style.background = 'transparent';
        tabRegister.style.color      = '#6b7280';
        tabRegister.style.fontWeight = '600';
        tabRegister.style.boxShadow  = 'none';
      }
    } else {
      signinPanel.style.display   = 'none';
      registerPanel.style.display = 'block';
      if (tabRegister) {
        tabRegister.style.background = 'white';
        tabRegister.style.color      = '#15803d';
        tabRegister.style.fontWeight = '700';
        tabRegister.style.boxShadow  = '0 1px 3px rgba(0,0,0,0.08)';
      }
      if (tabSignin) {
        tabSignin.style.background = 'transparent';
        tabSignin.style.color      = '#6b7280';
        tabSignin.style.fontWeight = '600';
        tabSignin.style.boxShadow  = 'none';
      }
    }
  }

  // ==========================================
  // ROLE SWITCHING - Sign In
  // ==========================================
  function setSignInRole(role) {
    _signInRole = role;
    var studentBtn  = document.getElementById('signin-role-student');
    var lecturerBtn = document.getElementById('signin-role-lecturer');
    var label       = document.getElementById('signin-id-label');
    var emailInput  = document.getElementById('signin-email');

    if (role === 'student') {
      _activateBtn(studentBtn,  '#16a34a', '#f0fdf4', '#15803d');
      _deactivateBtn(lecturerBtn);
      if (label)      label.textContent      = 'Student Email';
      if (emailInput) emailInput.placeholder = 'washington.adiado@students.jkuat.ac.ke';
      if (emailInput) emailInput.value       = 'washington.adiado@students.jkuat.ac.ke';
    } else {
      _activateBtn(lecturerBtn, '#2563eb', '#eff6ff', '#1d4ed8');
      _deactivateBtn(studentBtn);
      if (label)      label.textContent      = 'Staff Email';
      if (emailInput) emailInput.placeholder = 'oyugi@jkuat.ac.ke';
      if (emailInput) emailInput.value       = 'oyugi@jkuat.ac.ke';
    }
  }

  // ==========================================
  // ROLE SWITCHING - Register
  // ==========================================
  function setRegRole(role) {
    _regRole = role;
    var studentBtn  = document.getElementById('reg-role-student');
    var lecturerBtn = document.getElementById('reg-role-lecturer');
    var stuFields   = document.getElementById('reg-student-fields');
    var lecFields   = document.getElementById('reg-lecturer-fields');

    if (role === 'student') {
      _activateBtn(studentBtn,  '#16a34a', '#f0fdf4', '#15803d');
      _deactivateBtn(lecturerBtn);
      if (stuFields) stuFields.style.display = 'block';
      if (lecFields) lecFields.style.display = 'none';
    } else {
      _activateBtn(lecturerBtn, '#2563eb', '#eff6ff', '#1d4ed8');
      _deactivateBtn(studentBtn);
      if (stuFields) stuFields.style.display = 'none';
      if (lecFields) lecFields.style.display = 'block';
    }
  }

  function _activateBtn(btn, border, bg, color) {
    if (!btn) return;
    btn.style.borderColor = border;
    btn.style.background  = bg;
    btn.style.color       = color;
    btn.style.fontWeight  = '700';
  }

  function _deactivateBtn(btn) {
    if (!btn) return;
    btn.style.borderColor = '#e5e7eb';
    btn.style.background  = 'white';
    btn.style.color       = '#6b7280';
    btn.style.fontWeight  = '600';
  }

  // ==========================================
  // PASSWORD VISIBILITY
  // ==========================================
  function togglePw(inputId, btn) {
    var input = document.getElementById(inputId);
    if (!input) return;
    var show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    var icon = btn ? btn.querySelector('i') : null;
    if (icon) icon.className = show ? 'fas fa-eye-slash' : 'fas fa-eye';
  }

  // ==========================================
  // PASSWORD STRENGTH
  // ==========================================
  function checkStrength(pw) {
    var bar   = document.getElementById('pw-strength-bar');
    var label = document.getElementById('pw-strength-label');
    if (!bar || !label) return;

    var score = 0;
    if (pw.length >= 8)           score++;
    if (/[A-Z]/.test(pw))         score++;
    if (/[0-9]/.test(pw))         score++;
    if (/[^A-Za-z0-9]/.test(pw))  score++;

    var levels = [
      { pct: '0%',   color: '#d1d5db', text: '-'      },
      { pct: '25%',  color: '#ef4444', text: 'Weak'   },
      { pct: '50%',  color: '#f59e0b', text: 'Fair'   },
      { pct: '75%',  color: '#3b82f6', text: 'Good'   },
      { pct: '100%', color: '#22c55e', text: 'Strong' }
    ];
    var lvl = levels[score] || levels[0];
    bar.style.width      = lvl.pct;
    bar.style.background = lvl.color;
    label.textContent    = lvl.text;
    label.style.color    = lvl.color;
  }

  // ==========================================
  // VALIDATION
  // ==========================================
  function _validateSignIn() {
    var emailEl = document.getElementById('signin-email');
    var pwEl    = document.getElementById('signin-password');
    var email   = emailEl ? emailEl.value.trim() : '';
    var pw      = pwEl    ? pwEl.value           : '';
    if (!email)          return 'Please enter your email address.';
    if (!email.includes('@')) return 'Please enter a valid email address.';
    if (pw.length < 6)   return 'Password must be at least 6 characters.';
    return null;
  }

  function _validateRegister() {
    var pwEl      = document.getElementById('reg-password');
    var confirmEl = document.getElementById('reg-confirm');
    var termsEl   = document.getElementById('reg-terms');
    var pw        = pwEl      ? pwEl.value      : '';
    var confirm   = confirmEl ? confirmEl.value : '';
    var terms     = termsEl   ? termsEl.checked : false;

    if (_regRole === 'student') {
      var nameEl  = document.getElementById('reg-name');
      var regNoEl = document.getElementById('reg-student-id');
      var emailEl = document.getElementById('reg-email');
      var name    = nameEl  ? nameEl.value.trim()  : '';
      var regNo   = regNoEl ? regNoEl.value.trim()  : '';
      var email   = emailEl ? emailEl.value.trim()  : '';
      if (!name)  return 'Please enter your full name.';
      if (!regNo) return 'Please enter your registration number.';
      if (!email) return 'Please enter your JKUAT student email.';
      if (email.indexOf('@students.jkuat.ac.ke') === -1)
        return 'Please use your JKUAT student email (@students.jkuat.ac.ke).';
    } else {
      var nameEl2   = document.getElementById('reg-lec-name');
      var staffIdEl = document.getElementById('reg-staff-id');
      var emailEl2  = document.getElementById('reg-lec-email');
      var name2     = nameEl2   ? nameEl2.value.trim()   : '';
      var staffId   = staffIdEl ? staffIdEl.value.trim() : '';
      var email2    = emailEl2  ? emailEl2.value.trim()  : '';
      if (!name2)   return 'Please enter your full name.';
      if (!staffId) return 'Please enter your staff ID.';
      if (!email2)  return 'Please enter your JKUAT staff email.';
      if (email2.indexOf('@jkuat.ac.ke') === -1)
        return 'Please use your JKUAT staff email (@jkuat.ac.ke).';
    }

    if (pw.length < 8)   return 'Password must be at least 8 characters.';
    if (pw !== confirm)  return 'Passwords do not match.';
    if (!terms)          return 'Please accept the Terms of Service to continue.';
    return null;
  }

  // ==========================================
  // SIGN IN
  // ==========================================
  function handleSignIn() {
    var err = _validateSignIn();
    if (err) { _showError(err); return; }

    var btn      = document.getElementById('signin-btn');
    var emailEl  = document.getElementById('signin-email');
    var pwEl     = document.getElementById('signin-password');
    var email    = emailEl ? emailEl.value.trim() : '';
    var pw       = pwEl    ? pwEl.value           : '';

    _setLoading(btn, 'Signing in...');

    var useFirebase = (typeof FirebaseInit !== 'undefined')
      ? FirebaseInit.isConnected()
      : window._firebaseReady;

    if (useFirebase && window.auth) {
      window.auth.signInWithEmailAndPassword(email, pw)
        .then(function() {
          // onAuthStateChanged handles routing
        })
        .catch(function(e) {
          _resetBtn(btn, '<i class="fas fa-sign-in-alt"></i> Sign In');
          _showError(_friendlyError(e.code));
        });
    } else {
      // Demo mode - route directly based on selected role
      setTimeout(function() {
        _routeAfterLogin(_signInRole);
      }, 1000);
    }
  }

  // ==========================================
  // REGISTER
  // ==========================================
  function handleRegister() {
    var err = _validateRegister();
    if (err) { _showError(err); return; }

    var btn = document.getElementById('register-btn');
    _setLoading(btn, 'Creating account...');

    var useFirebase = (typeof FirebaseInit !== 'undefined')
      ? FirebaseInit.isConnected()
      : window._firebaseReady;

    if (useFirebase && window.auth) {
      _registerWithFirebase(btn);
    } else {
      _registerDemo(btn);
    }
  }

  function _registerWithFirebase(btn) {
    var email, pw;

    if (_regRole === 'student') {
      var emailEl = document.getElementById('reg-email');
      var pwEl    = document.getElementById('reg-password');
      email = emailEl ? emailEl.value.trim() : '';
      pw    = pwEl    ? pwEl.value           : '';
    } else {
      var emailEl2 = document.getElementById('reg-lec-email');
      var pwEl2    = document.getElementById('reg-password');
      email = emailEl2 ? emailEl2.value.trim() : '';
      pw    = pwEl2    ? pwEl2.value           : '';
    }

    window.auth.createUserWithEmailAndPassword(email, pw)
      .then(function(cred) {
        var uid = cred.user.uid;
        return _saveProfile(uid, email);
      })
      .then(function() {
        if (_regRole === 'student') {
          _showSuccess('Account created! Welcome to AttendEase.');
          setTimeout(function() { _routeAfterLogin('student'); }, 1500);
        } else {
          _showSuccess('Account submitted! Awaiting admin approval. Check your email.');
          _resetBtn(btn, '<i class="fas fa-user-plus"></i> Create Account');
          setTimeout(function() { showTab('signin'); }, 2500);
        }
      })
      .catch(function(e) {
        _resetBtn(btn, '<i class="fas fa-user-plus"></i> Create Account');
        _showError(_friendlyError(e.code));
      });
  }

  function _saveProfile(uid, email) {
    if (_regRole === 'student') {
      var nameEl    = document.getElementById('reg-name');
      var regNoEl   = document.getElementById('reg-student-id');
      var programEl = document.getElementById('reg-program');
      var yearEl    = document.getElementById('reg-year');
      var semEl     = document.getElementById('reg-sem');

      var name    = nameEl    ? nameEl.value.trim()    : '';
      var regNo   = regNoEl   ? regNoEl.value.trim()   : '';
      var program = programEl ? programEl.value.trim() : 'BSc Computer Technology';
      var yearStr = yearEl    ? yearEl.value            : 'Year 1';
      var semStr  = semEl     ? semEl.value             : 'Sem 1';
      var year    = parseInt(yearStr.replace('Year ', '')) || 1;
      var sem     = parseInt(semStr.replace('Sem ', ''))   || 1;

      var nameParts = name.split(' ');
      var initials  = nameParts.map(function(n) { return n[0] || ''; }).join('').slice(0,2).toUpperCase();

      var profile = {
        uid:            uid,
        name:           name,
        firstName:      nameParts[0] || name,
        initials:       initials,
        id:             regNo,
        email:          email,
        program:        program,
        year:           year,
        semester:       sem,
        faculty:        'Faculty of Science',
        department:     'Department of Computing',
        role:           'student',
        attendanceRate: 0,
        attended:       0,
        absent:         0,
        late:           0,
        enrolledClasses: []
      };

      // Update local AppData
      Object.assign(AppData.student, profile);

      if (window.Collections && window.Collections.students) {
        var batch = window.db.batch();

        // Write student profile (doc ID = registration number)
        var studentRef = window.Collections.students.doc(regNo);
        batch.set(studentRef, Object.assign({}, profile, {
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        }));

        // Write role lookup doc (doc ID = Firebase Auth UID)
        var roleRef = window.db.collection('userRoles').doc(uid);
        batch.set(roleRef, {
          uid:   uid,
          email: email,
          role:  'student',
          regNo: regNo
        });

        return batch.commit();
      }
      return Promise.resolve();

    } else {
      var nameEl2   = document.getElementById('reg-lec-name');
      var staffIdEl = document.getElementById('reg-staff-id');
      var facultyEl = document.getElementById('reg-faculty');
      var officeEl  = document.getElementById('reg-office');

      var name2    = nameEl2   ? nameEl2.value.trim()   : '';
      var staffId  = staffIdEl ? staffIdEl.value.trim() : '';
      var faculty  = facultyEl ? facultyEl.value.trim() : 'Faculty of Science';
      var office   = officeEl  ? officeEl.value.trim()  : 'SCB Block';

      var nameParts2 = name2.split(' ');
      var initials2  = nameParts2.map(function(n) { return n[0] || ''; }).join('').slice(0,2).toUpperCase();

      var profile2 = {
        uid:        uid,
        name:       name2,
        fullName:   name2,
        initials:   initials2,
        id:         staffId,
        email:      email,
        faculty:    faculty,
        department: 'Department of Computing',
        office:     office,
        role:       'lecturer',
        approved:   false,
        classes:    []
      };

      Object.assign(AppData.lecturer, profile2);

      if (window.Collections && window.Collections.lecturers) {
        var batch2 = window.db.batch();

        // Write lecturer profile (doc ID = staff ID)
        var lecRef = window.Collections.lecturers.doc(staffId);
        batch2.set(lecRef, Object.assign({}, profile2, {
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        }));

        // Write role lookup doc
        var roleRef2 = window.db.collection('userRoles').doc(uid);
        batch2.set(roleRef2, {
          uid:     uid,
          email:   email,
          role:    'lecturer',
          staffId: staffId
        });

        return batch2.commit();
      }
      return Promise.resolve();
    }
  }

  function _registerDemo(btn) {
    // No Firebase - simulate with local data only
    setTimeout(function() {
      if (_regRole === 'student') {
        var nameEl  = document.getElementById('reg-name');
        var regNoEl = document.getElementById('reg-student-id');
        var emailEl = document.getElementById('reg-email');
        var name    = nameEl  ? nameEl.value.trim()  : 'New Student';
        var regNo   = regNoEl ? regNoEl.value.trim()  : 'SCT221-0001';
        var email   = emailEl ? emailEl.value.trim()  : '';

        var nameParts = name.split(' ');
        AppData.student.name      = name;
        AppData.student.firstName = nameParts[0] || name;
        AppData.student.initials  = nameParts.map(function(n){ return n[0]||''; }).join('').slice(0,2).toUpperCase();
        AppData.student.id        = regNo;
        AppData.student.email     = email;

        _showSuccess('Account created! (Demo mode - no Firebase connection)');
        setTimeout(function() { _routeAfterLogin('student'); }, 1500);

      } else {
        var nameEl2   = document.getElementById('reg-lec-name');
        var staffIdEl = document.getElementById('reg-staff-id');
        var name2     = nameEl2   ? nameEl2.value.trim()   : 'New Lecturer';
        var staffId   = staffIdEl ? staffIdEl.value.trim() : 'LEC999';

        var nameParts2 = name2.split(' ');
        AppData.lecturer.name     = name2;
        AppData.lecturer.fullName = name2;
        AppData.lecturer.initials = nameParts2.map(function(n){ return n[0]||''; }).join('').slice(0,2).toUpperCase();
        AppData.lecturer.id       = staffId;

        _showSuccess('Account created! (Demo mode - awaiting admin approval)');
        _resetBtn(btn, '<i class="fas fa-user-plus"></i> Create Account');
        setTimeout(function() { showTab('signin'); }, 2500);
      }
    }, 1200);
  }

  // ==========================================
  // ROUTING
  // ==========================================
  function _routeAfterLogin(role) {
    if (typeof loadScreen === 'function') {
      if (role === 'lecturer') {
        loadScreen('admin');
      } else {
        loadScreen('biometric');
      }
    }
  }

  // ==========================================
  // UI HELPERS
  // ==========================================
  function _setLoading(btn, text) {
    if (!btn) return;
    btn._origHTML = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner" style="animation:spin 0.8s linear infinite;display:inline-block;"></i> ' + text;
    btn.disabled  = true;
    btn.style.opacity = '0.75';
  }

  function _resetBtn(btn, html) {
    if (!btn) return;
    btn.innerHTML = html || btn._origHTML || 'Submit';
    btn.disabled  = false;
    btn.style.opacity = '1';
  }

  function _showError(msg) {
    _removeAlert();
    var alert = document.createElement('div');
    alert.id = 'auth-alert';
    alert.style.cssText = 'margin:0 24px 16px;padding:12px 16px;background:#fee2e2;border:1.5px solid #fecaca;border-radius:12px;display:flex;align-items:center;gap:10px;font-size:13px;color:#dc2626;font-weight:500;';
    alert.innerHTML = '<i class="fas fa-exclamation-circle" style="font-size:16px;flex-shrink:0;"></i><span>' + msg + '</span>';
    _insertAlert(alert);
    setTimeout(_removeAlert, 6000);
  }

  function _showSuccess(msg) {
    _removeAlert();
    var alert = document.createElement('div');
    alert.id = 'auth-alert';
    alert.style.cssText = 'margin:0 24px 16px;padding:12px 16px;background:#f0fdf4;border:1.5px solid #bbf7d0;border-radius:12px;display:flex;align-items:center;gap:10px;font-size:13px;color:#15803d;font-weight:500;';
    alert.innerHTML = '<i class="fas fa-check-circle" style="font-size:16px;flex-shrink:0;"></i><span>' + msg + '</span>';
    _insertAlert(alert);
  }

  function _insertAlert(alertEl) {
    // Try to insert before the active panel
    var signinPanel   = document.getElementById('panel-signin');
    var registerPanel = document.getElementById('panel-register');
    var activePanel   = (signinPanel && signinPanel.style.display !== 'none')
      ? signinPanel : registerPanel;
    if (activePanel && activePanel.parentNode) {
      activePanel.parentNode.insertBefore(alertEl, activePanel);
    } else {
      // Fallback: append to screen container
      var container = document.getElementById('screen-container');
      if (container) container.appendChild(alertEl);
    }
  }

  function _removeAlert() {
    var old = document.getElementById('auth-alert');
    if (old && old.parentNode) old.parentNode.removeChild(old);
  }

  function _friendlyError(code) {
    var map = {
      'auth/user-not-found':          'No account found with this email. Please register first.',
      'auth/wrong-password':          'Incorrect password. Please try again.',
      'auth/invalid-email':           'Please enter a valid email address.',
      'auth/email-already-in-use':    'An account with this email already exists. Try signing in.',
      'auth/weak-password':           'Password is too weak. Use at least 8 characters.',
      'auth/too-many-requests':       'Too many attempts. Please wait a moment and try again.',
      'auth/network-request-failed':  'Network error. Check your internet connection.',
      'auth/invalid-credential':      'Invalid email or password. Please check and try again.',
      'auth/operation-not-allowed':   'Email sign-in is not enabled. Go to Firebase Console > Authentication > Sign-in method and enable Email/Password.',
      'auth/configuration-not-found': 'Firebase Authentication is not configured. Go to Firebase Console > Authentication > Get Started, then enable Email/Password sign-in.',
      'auth/internal-error':          'Firebase internal error. Check your Firebase Console configuration.',
      'auth/app-not-authorized':      'This app is not authorized. Check your Firebase project settings.',
      'auth/invalid-api-key':         'Invalid Firebase API key. Check your configuration.'
    };
    return map[code] || ('Sign-in error (' + (code || 'unknown') + '). Please try again.');
  }

  // ==========================================
// ATTACH EVENTS (called after screen renders)
  // ==========================================
  function attachEvents() {

    // Sign In button
    var signinBtn = document.getElementById('signin-btn');
    if (signinBtn) {
      // Remove old listeners by cloning
      var newSigninBtn = signinBtn.cloneNode(true);
      signinBtn.parentNode.replaceChild(newSigninBtn, signinBtn);
      newSigninBtn.addEventListener('click', handleSignIn);
    }

    // Register button
    var regBtn = document.getElementById('register-btn');
    if (regBtn) {
      var newRegBtn = regBtn.cloneNode(true);
      regBtn.parentNode.replaceChild(newRegBtn, regBtn);
      newRegBtn.addEventListener('click', handleRegister);
    }

    // Forgot password link
    var forgotLink = document.getElementById('signin-forgot');
    if (forgotLink) {
      forgotLink.addEventListener('click', function(e) {
        e.preventDefault();
        if (typeof loadScreen === 'function') loadScreen('forgot');
      });
    }

    // Biometric buttons
    var bioBtns = document.querySelectorAll('.biometric-btn');
    bioBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        if (typeof loadScreen === 'function') loadScreen('biometric');
      });
    });

    // Firebase auth state listener - attach only once per page load
    if (window._firebaseReady && window.auth && !_authListenerAttached) {
      _authListenerAttached = true;
      window.auth.onAuthStateChanged(function(user) {
        // Only auto-route if we're currently on the auth screen
        var container = document.getElementById('screen-container');
        if (!container) return;
        var isOnAuthScreen = container.querySelector('#panel-signin') !== null;
        if (user && isOnAuthScreen) {
          var isLecturer = user.email &&
            user.email.indexOf('@jkuat.ac.ke') !== -1 &&
            user.email.indexOf('@students.jkuat.ac.ke') === -1;
          _routeAfterLogin(isLecturer ? 'lecturer' : 'student');
        }
      });
    }
  }

  // Public API
  return {
    showTab:        showTab,
    setSignInRole:  setSignInRole,
    setRegRole:     setRegRole,
    togglePw:       togglePw,
    checkStrength:  checkStrength,
    handleSignIn:   handleSignIn,
    handleRegister: handleRegister,
    attachEvents:   attachEvents
  };

})();

