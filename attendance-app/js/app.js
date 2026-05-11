/* ============================================
   ATTENDEASE - MAIN APP CONTROLLER
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  // Expose loadScreen globally AFTER DOM is ready
  window.loadScreen = loadScreen;

  setupNavigation();
  loadScreen('splash');

  // Auto-transition from splash to auth screen after 2.8s
  setTimeout(function() {
    loadScreen('roleselect');
    setActiveNav('roleselect');
  }, 2800);
});

// ============================================
// SCREEN LOADER
// ============================================
function loadScreen(screenName) {
  var container = document.getElementById('screen-container');
  if (!container) return;

  // Destroy maps and stop listeners when leaving screens
  try { if (typeof GpsMap      !== 'undefined') GpsMap.destroy();      } catch(e) {}
  try { if (typeof LecturerMap !== 'undefined') LecturerMap.destroy(); } catch(e) {}
  try { if (typeof RealTime    !== 'undefined') RealTime.stopAll();     } catch(e) {}

  // Stop student location broadcast
  try {
    if (typeof RealTime !== 'undefined' && AppData && AppData.student) {
      RealTime.stopLocationBroadcast(AppData.student.id);
    }
  } catch(e) {}

  // Fade out
  container.style.opacity    = '0';
  container.style.transform  = 'scale(0.98)';
  container.style.transition = 'opacity 0.15s ease, transform 0.15s ease';

  setTimeout(function() {
    try {
      var renderFn = Screens[screenName];
      container.innerHTML = renderFn ? renderFn() : Screens.splash();
    } catch(e) {
      console.error('Screen render error for "' + screenName + '":', e.message);
      container.innerHTML = Screens.splash ? Screens.splash() : '<div style="padding:40px;text-align:center;color:#16a34a;font-family:sans-serif;"><h2>AttendEase</h2><p>Loading...</p></div>';
    }

    // Fade in
    container.style.opacity   = '1';
    container.style.transform = 'scale(1)';

    // Screen-specific init
    try { _initScreen(screenName); } catch(e) {
      console.error('Screen init error for "' + screenName + '":', e.message);
    }

    attachScreenEvents(screenName);
    setActiveNav(screenName);
  }, 150);
}

// ============================================
// SCREEN-SPECIFIC INITIALISATION
// ============================================
function _initScreen(screenName) {
  // Student GPS screen
  if (screenName === 'gps') {
    if (typeof GpsMap !== 'undefined') {
      GpsMap.init(AppData.todayClasses[0]);
    }
    if (typeof RealTime !== 'undefined') {
      RealTime.startLocationBroadcast(AppData.student.id, AppData.todayClasses[0].id);
    }
  }

  // Student dashboard - load live data
  if (screenName === 'dashboard') {
    if (typeof RealTime !== 'undefined') {
      RealTime.loadStudentDashboard(AppData.student.id);
    }
  }

  // Lecturer class report - live listener
  if (screenName === 'classreport') {
    if (typeof RealTime !== 'undefined') {
      var cls  = AppData.todayClasses[0];
      var date = new Date().toISOString().split('T')[0];
      RealTime.listenClassReport(cls.id, date, function(records) {
        var listEl = document.getElementById('attendance-list');
        if (listEl) listEl.innerHTML = _renderStudentList(records);
        var present = records.filter(function(r){ return r.status === 'present'; }).length;
        var absent  = records.filter(function(r){ return r.status === 'absent';  }).length;
        var late    = records.filter(function(r){ return r.status === 'late';    }).length;
        var total   = records.length || 1;
        _updateStatEl('stat-present', present,  'var(--green-600)');
        _updateStatEl('stat-absent',  absent,   '#dc2626');
        _updateStatEl('stat-late',    late,     '#d97706');
        _updateStatEl('stat-rate',    Math.round((present/total)*100) + '%', 'var(--gray-700)');
      });
    }
  }

  // Lecturer live map
  if (screenName === 'lecturermap') {
    if (typeof LecturerMap !== 'undefined') {
      LecturerMap.init(AppData.todayClasses[0]);
    }
  }

  // Admin dashboard - live stats
  if (screenName === 'admin') {
    if (typeof RealTime !== 'undefined') {
      var cls  = AppData.todayClasses[0];
      var date = new Date().toISOString().split('T')[0];
      RealTime.listenAdminStats(cls.id, date, function(stats) {
        var boxes = document.querySelectorAll('.admin-card [style*="font-size:22px"]');
        if (boxes[0]) boxes[0].textContent = stats.present;
        if (boxes[1]) boxes[1].textContent = stats.absent;
        if (boxes[2]) boxes[2].textContent = stats.late;
      });
    }
  }
}

// ============================================
// NAVIGATION
// ============================================
function setupNavigation() {
  var navButtons = document.querySelectorAll('.nav-btn');
  navButtons.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      navButtons.forEach(function(b) { b.classList.remove('active'); });
      e.currentTarget.classList.add('active');
      var screenName = e.currentTarget.getAttribute('data-screen');
      loadScreen(screenName);
    });
  });
}

function setActiveNav(screenName) {
  var navButtons = document.querySelectorAll('.nav-btn');
  navButtons.forEach(function(btn) {
    btn.classList.remove('active');
    if (btn.getAttribute('data-screen') === screenName) {
      btn.classList.add('active');
    }
  });
}

// ============================================
// SCREEN EVENT WIRING
// ============================================
function attachScreenEvents(screenName) {

  // Back buttons
  document.querySelectorAll('.header-back').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var backMap = {
        biometric:       'roleselect',
        forgot:          'roleselect',
        gps:             'dashboard',
        success:         'dashboard',
        outside:         'dashboard',
        schedule:        'dashboard',
        reports:         'dashboard',
        analytics:       'dashboard',
        classreport:     'admin',
        profile:         'dashboard',
        lecturerprofile: 'admin',
        settings:        'profile',
      };
      loadScreen(backMap[screenName] || 'roleselect');
    });
  });

  // Auth screen (roleselect / login / lecturerlogin all use same screen)
  if (screenName === 'roleselect' || screenName === 'login' || screenName === 'lecturerlogin') {
    if (typeof AuthUI !== 'undefined') {
      try { AuthUI.attachEvents(); } catch(e) { console.warn('AuthUI.attachEvents error:', e.message); }
    }
  }

  // Biometric - auto advance to dashboard after 3s
  if (screenName === 'biometric') {
    var bioIcon = document.querySelector('.biometric-icon');
    if (bioIcon) {
      bioIcon.style.cursor = 'pointer';
      bioIcon.addEventListener('click', function() { loadScreen('dashboard'); });
    }
    setTimeout(function() { loadScreen('dashboard'); }, 3200);
  }

  // Auto-return after success / outside range
  if (screenName === 'success') setTimeout(function() { loadScreen('dashboard'); }, 5000);
  if (screenName === 'outside') setTimeout(function() { loadScreen('dashboard'); }, 5000);

  // Forgot password
  if (screenName === 'forgot') {
    var submitBtn = document.querySelector('.btn-primary');
    if (submitBtn) {
      submitBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showLoadingOnBtn(submitBtn, 'Sending...', function() {
          showToast('Reset link sent to your email!', 'success');
          setTimeout(function() { loadScreen('roleselect'); }, 1500);
        });
      });
    }
  }

  // Schedule tabs
  document.querySelectorAll('.schedule-tab').forEach(function(tab) {
    tab.addEventListener('click', function(e) {
      document.querySelectorAll('.schedule-tab').forEach(function(t) { t.classList.remove('active'); });
      e.currentTarget.classList.add('active');
    });
  });

  // Period buttons (analytics)
  document.querySelectorAll('.period-btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      document.querySelectorAll('.period-btn').forEach(function(b) { b.classList.remove('active'); });
      e.currentTarget.classList.add('active');
    });
  });

  // Chip filters
  document.querySelectorAll('.chip').forEach(function(chip) {
    chip.addEventListener('click', function(e) {
      var parent = e.currentTarget.parentElement;
      parent.querySelectorAll('.chip').forEach(function(c) { c.classList.remove('active'); });
      e.currentTarget.classList.add('active');
    });
  });
}

// ============================================
// HELPERS
// ============================================
function _updateStatEl(id, value, color) {
  var el = document.getElementById(id);
  if (!el) return;
  var valueEl = el.querySelector('[style*="font-size:20px"]') ||
                el.querySelector('[style*="font-size:22px"]');
  if (valueEl) {
    valueEl.textContent = value;
    if (color) valueEl.style.color = color;
  }
}

function showLoadingOnBtn(btn, text, callback) {
  var original = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner" style="animation:spin 0.8s linear infinite;"></i> ' + text;
  btn.disabled  = true;
  btn.style.opacity = '0.8';
  setTimeout(function() {
    btn.innerHTML = original;
    btn.disabled  = false;
    btn.style.opacity = '1';
    if (callback) callback();
  }, 1200);
}

function showToast(message, type) {
  type = type || 'success';
  var existing = document.querySelector('.toast-container');
  if (existing) existing.remove();

  var container = document.createElement('div');
  container.className = 'toast-container';
  container.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);z-index:9999;width:320px;';

  var icons = { success: 'check-circle', error: 'times-circle', warning: 'exclamation-circle' };
  var toast = document.createElement('div');
  toast.className = 'toast toast-' + type;
  toast.innerHTML = '<i class="fas fa-' + (icons[type] || 'check-circle') + '"></i><span>' + message + '</span>';

  container.appendChild(toast);
  document.body.appendChild(container);

  setTimeout(function() {
    container.style.opacity    = '0';
    container.style.transition = 'opacity 0.3s ease';
    setTimeout(function() { if (container.parentNode) container.remove(); }, 300);
  }, 3000);
}
