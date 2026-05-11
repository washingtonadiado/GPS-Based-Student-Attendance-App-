/* AttendEase Screens - Part 1 */
const Screens = {};

// ============================================
// SPLASH SCREEN
// ============================================
Screens.splash = function() {
  return `
  <div class="screen splash-screen">
    <div class="splash-logo animate-float">
      <i class="fas fa-map-marker-alt"></i>
    </div>
    <h1 class="splash-title">AttendEase</h1>
    <p class="splash-subtitle">Smart GPS Attendance System</p>
    <div class="splash-loader"></div>
    <p style="color:rgba(255,255,255,0.5);font-size:12px;margin-top:40px;">Powered by Firebase</p>
  </div>`;
};

// ============================================
// UNIFIED AUTH SCREEN
// Tabs: Sign In | Create Account  |  Role: Student | Lecturer
// ============================================
Screens.roleselect = function() {
  return `
  <div class="screen animate-fade" style="background:white;overflow-y:auto;scrollbar-width:none;">

    <!-- Hero Header -->
    <div style="background:var(--grad-hero);padding:52px 28px 36px;text-align:center;position:relative;overflow:hidden;border-radius:0 0 36px 36px;">
      <div style="position:absolute;width:300px;height:300px;background:radial-gradient(circle,rgba(255,255,255,0.08) 0%,transparent 70%);border-radius:50%;top:-120px;right:-80px;pointer-events:none;"></div>
      <div style="position:absolute;width:180px;height:180px;background:radial-gradient(circle,rgba(255,255,255,0.06) 0%,transparent 70%);border-radius:50%;bottom:-60px;left:-40px;pointer-events:none;"></div>
      <div style="width:76px;height:76px;background:white;border-radius:22px;display:flex;align-items:center;justify-content:center;font-size:32px;color:var(--green-600);box-shadow:0 16px 40px rgba(0,0,0,0.22);margin:0 auto 16px;animation:bounce 2.5s ease infinite;">
        <i class="fas fa-map-marker-alt"></i>
      </div>
      <h1 style="font-size:28px;font-weight:800;color:white;margin-bottom:4px;letter-spacing:-0.5px;">AttendEase</h1>
      <p style="font-size:13px;color:rgba(255,255,255,0.75);">JKUAT Smart GPS Attendance System</p>
    </div>

    <!-- Tab switcher -->
    <div style="display:flex;margin:24px 24px 0;background:var(--gray-100);border-radius:14px;padding:4px;gap:4px;">
      <button id="tab-signin" onclick="AuthUI.showTab('signin')" style="flex:1;padding:10px;border:none;border-radius:10px;font-family:var(--font-family);font-size:14px;font-weight:700;cursor:pointer;background:white;color:var(--green-700);box-shadow:var(--shadow-sm);transition:all 0.2s;">Sign In</button>
      <button id="tab-register" onclick="AuthUI.showTab('register')" style="flex:1;padding:10px;border:none;border-radius:10px;font-family:var(--font-family);font-size:14px;font-weight:600;cursor:pointer;background:transparent;color:var(--gray-500);transition:all 0.2s;">Create Account</button>
    </div>

    <!-- ===== SIGN IN PANEL ===== -->
    <div id="panel-signin" style="padding:20px 24px 0;">
      <div style="display:flex;gap:10px;margin-bottom:20px;">
        <button id="signin-role-student" onclick="AuthUI.setSignInRole('student')" style="flex:1;padding:10px 8px;border:2px solid var(--green-500);border-radius:12px;background:var(--green-50);font-family:var(--font-family);font-size:13px;font-weight:700;color:var(--green-700);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:all 0.2s;">
          <i class="fas fa-user-graduate"></i> Student
        </button>
        <button id="signin-role-lecturer" onclick="AuthUI.setSignInRole('lecturer')" style="flex:1;padding:10px 8px;border:2px solid var(--gray-200);border-radius:12px;background:white;font-family:var(--font-family);font-size:13px;font-weight:600;color:var(--gray-500);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:all 0.2s;">
          <i class="fas fa-chalkboard-teacher"></i> Lecturer
        </button>
      </div>
      <div class="input-group">
        <label class="input-label" id="signin-id-label">Student Email</label>
        <div class="input-wrapper">
          <i class="fas fa-envelope input-icon"></i>
          <input id="signin-email" class="input-field" type="email" placeholder="washington.adiado@students.jkuat.ac.ke" value="washington.adiado@students.jkuat.ac.ke"/>
        </div>
      </div>
      <div class="input-group">
        <label class="input-label">Password</label>
        <div class="input-wrapper">
          <i class="fas fa-lock input-icon"></i>
          <input id="signin-password" class="input-field" type="password" placeholder="Enter your password" value="password123"/>
          <button class="input-toggle" onclick="AuthUI.togglePw('signin-password',this)"><i class="fas fa-eye"></i></button>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--gray-600);cursor:pointer;">
          <input type="checkbox" checked style="accent-color:var(--green-600);width:15px;height:15px;"/> Remember me
        </label>
        <a href="#" id="signin-forgot" style="font-size:13px;color:var(--green-600);font-weight:600;text-decoration:none;">Forgot Password?</a>
      </div>
      <button id="signin-btn" class="btn btn-primary btn-block btn-lg" style="margin-bottom:16px;">
        <i class="fas fa-sign-in-alt"></i> Sign In
      </button>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:20px;">
        <button class="btn btn-ghost biometric-btn" style="font-size:13px;">
          <i class="fas fa-fingerprint" style="color:var(--green-600);font-size:16px;"></i> Fingerprint
        </button>
        <button class="btn btn-ghost biometric-btn" style="font-size:13px;">
          <i class="fas fa-camera" style="color:var(--green-600);font-size:16px;"></i> Face ID
        </button>
      </div>
      <p style="text-align:center;font-size:13px;color:var(--gray-500);margin-bottom:24px;">
        No account yet? <a href="#" onclick="AuthUI.showTab('register')" style="color:var(--green-600);font-weight:700;text-decoration:none;">Create one free</a>
      </p>
    </div>

    <!-- ===== CREATE ACCOUNT PANEL ===== -->
    <div id="panel-register" style="padding:20px 24px 0;display:none;">
      <div style="display:flex;gap:10px;margin-bottom:20px;">
        <button id="reg-role-student" onclick="AuthUI.setRegRole('student')" style="flex:1;padding:10px 8px;border:2px solid var(--green-500);border-radius:12px;background:var(--green-50);font-family:var(--font-family);font-size:13px;font-weight:700;color:var(--green-700);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:all 0.2s;">
          <i class="fas fa-user-graduate"></i> Student
        </button>
        <button id="reg-role-lecturer" onclick="AuthUI.setRegRole('lecturer')" style="flex:1;padding:10px 8px;border:2px solid var(--gray-200);border-radius:12px;background:white;font-family:var(--font-family);font-size:13px;font-weight:600;color:var(--gray-500);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:all 0.2s;">
          <i class="fas fa-chalkboard-teacher"></i> Lecturer
        </button>
      </div>

      <!-- Student-only fields -->
      <div id="reg-student-fields">
        <div class="input-group">
          <label class="input-label">Full Name</label>
          <div class="input-wrapper"><i class="fas fa-user input-icon"></i>
            <input id="reg-name" class="input-field" type="text" placeholder="e.g. Washington Adiado"/>
          </div>
        </div>
        <div class="input-group">
          <label class="input-label">Registration Number</label>
          <div class="input-wrapper"><i class="fas fa-id-card input-icon"></i>
            <input id="reg-student-id" class="input-field" type="text" placeholder="e.g. SCT221-0042/2022"/>
          </div>
        </div>
        <div class="input-group">
          <label class="input-label">JKUAT Student Email</label>
          <div class="input-wrapper"><i class="fas fa-envelope input-icon"></i>
            <input id="reg-email" class="input-field" type="email" placeholder="firstname.lastname@students.jkuat.ac.ke"/>
          </div>
        </div>
        <div class="input-group">
          <label class="input-label">Programme</label>
          <div class="input-wrapper"><i class="fas fa-book input-icon"></i>
            <input id="reg-program" class="input-field" type="text" placeholder="e.g. BSc Computer Technology"/>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div class="input-group">
            <label class="input-label">Year</label>
            <div class="input-wrapper"><i class="fas fa-layer-group input-icon"></i>
              <select id="reg-year" class="input-field" style="padding-left:46px;">
                <option>Year 1</option><option>Year 2</option><option selected>Year 3</option><option>Year 4</option>
              </select>
            </div>
          </div>
          <div class="input-group">
            <label class="input-label">Semester</label>
            <div class="input-wrapper"><i class="fas fa-calendar input-icon"></i>
              <select id="reg-sem" class="input-field" style="padding-left:46px;">
                <option>Sem 1</option><option>Sem 2</option><option selected>Sem 3</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- Lecturer-only fields -->
      <div id="reg-lecturer-fields" style="display:none;">
        <div class="input-group">
          <label class="input-label">Full Name</label>
          <div class="input-wrapper"><i class="fas fa-user input-icon"></i>
            <input id="reg-lec-name" class="input-field" type="text" placeholder="e.g. Mr. Oyugi"/>
          </div>
        </div>
        <div class="input-group">
          <label class="input-label">Staff ID</label>
          <div class="input-wrapper"><i class="fas fa-id-badge input-icon"></i>
            <input id="reg-staff-id" class="input-field" type="text" placeholder="e.g. LEC001"/>
          </div>
        </div>
        <div class="input-group">
          <label class="input-label">JKUAT Staff Email</label>
          <div class="input-wrapper"><i class="fas fa-envelope input-icon"></i>
            <input id="reg-lec-email" class="input-field" type="email" placeholder="surname@jkuat.ac.ke"/>
          </div>
        </div>
        <div class="input-group">
          <label class="input-label">Faculty / Department</label>
          <div class="input-wrapper"><i class="fas fa-university input-icon"></i>
            <input id="reg-faculty" class="input-field" type="text" placeholder="e.g. Faculty of Science"/>
          </div>
        </div>
        <div class="input-group">
          <label class="input-label">Office Room</label>
          <div class="input-wrapper"><i class="fas fa-door-open input-icon"></i>
            <input id="reg-office" class="input-field" type="text" placeholder="e.g. SCB Block, Room 402"/>
          </div>
        </div>
        <div style="background:#eff6ff;border:1.5px solid #bfdbfe;border-radius:12px;padding:12px 14px;margin-bottom:16px;">
          <p style="font-size:12px;color:#1e40af;line-height:1.6;margin:0;">
            <i class="fas fa-info-circle"></i>
            <strong> Lecturer accounts</strong> require admin approval. You will receive a confirmation email at your JKUAT address within 24 hours.
          </p>
        </div>
      </div>

      <!-- Shared password fields -->
      <div class="input-group">
        <label class="input-label">Password</label>
        <div class="input-wrapper"><i class="fas fa-lock input-icon"></i>
          <input id="reg-password" class="input-field" type="password" placeholder="Min. 8 characters" oninput="AuthUI.checkStrength(this.value)"/>
          <button class="input-toggle" onclick="AuthUI.togglePw('reg-password',this)"><i class="fas fa-eye"></i></button>
        </div>
      </div>
      <div class="input-group">
        <label class="input-label">Confirm Password</label>
        <div class="input-wrapper"><i class="fas fa-lock input-icon"></i>
          <input id="reg-confirm" class="input-field" type="password" placeholder="Re-enter password"/>
          <button class="input-toggle" onclick="AuthUI.togglePw('reg-confirm',this)"><i class="fas fa-eye"></i></button>
        </div>
      </div>

      <!-- Password strength -->
      <div style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="font-size:11px;color:var(--gray-500);">Password strength</span>
          <span id="pw-strength-label" style="font-size:11px;font-weight:600;color:var(--gray-400);">-</span>
        </div>
        <div style="height:4px;background:var(--gray-200);border-radius:4px;overflow:hidden;">
          <div id="pw-strength-bar" style="height:100%;width:0%;background:var(--green-500);border-radius:4px;transition:all 0.3s;"></div>
        </div>
      </div>

      <!-- Terms -->
      <label style="display:flex;align-items:flex-start;gap:10px;margin-bottom:20px;cursor:pointer;">
        <input id="reg-terms" type="checkbox" style="accent-color:var(--green-600);width:16px;height:16px;margin-top:2px;flex-shrink:0;"/>
        <span style="font-size:12px;color:var(--gray-600);line-height:1.5;">
          I agree to the <a href="#" style="color:var(--green-600);font-weight:600;text-decoration:none;">Terms of Service</a> and
          <a href="#" style="color:var(--green-600);font-weight:600;text-decoration:none;">Privacy Policy</a>
        </span>
      </label>

      <button id="register-btn" class="btn btn-primary btn-block btn-lg" style="margin-bottom:16px;">
        <i class="fas fa-user-plus"></i> Create Account
      </button>
      <p style="text-align:center;font-size:13px;color:var(--gray-500);margin-bottom:24px;">
        Already have an account? <a href="#" onclick="AuthUI.showTab('signin')" style="color:var(--green-600);font-weight:700;text-decoration:none;">Sign in</a>
      </p>
    </div>

  </div>`;
};

// Aliases so old nav buttons still work
Screens.login         = Screens.roleselect;
Screens.lecturerlogin = Screens.roleselect;
// LECTURER PROFILE SCREEN  (new)
// ============================================
Screens.lecturerprofile = function() {
  return `
  <div class="screen animate-fade" style="background:var(--gray-50);">
    <div class="status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">
        <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
      </div>
    </div>

    <!-- Header -->
    <div style="background:linear-gradient(160deg,#1e3a8a 0%,#1d4ed8 60%,#3b82f6 100%);padding:20px 24px 32px;border-radius:0 0 32px 32px;color:white;position:relative;overflow:hidden;">
      <div style="position:absolute;width:200px;height:200px;background:radial-gradient(circle,rgba(255,255,255,0.07) 0%,transparent 70%);border-radius:50%;top:-80px;right:-60px;"></div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;position:relative;z-index:1;">
        <h2 style="font-size:20px;font-weight:700;">My Profile</h2>
        <button onclick="loadScreen('settings')" style="width:36px;height:36px;background:rgba(255,255,255,0.15);border:none;border-radius:50%;color:white;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;">
          <i class="fas fa-cog"></i>
        </button>
      </div>
      <div style="display:flex;align-items:center;gap:16px;position:relative;z-index:1;">
        <div style="position:relative;">
          <div style="width:72px;height:72px;background:rgba(255,255,255,0.2);border-radius:50%;border:3px solid rgba(255,255,255,0.4);display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;color:white;">${AppData.lecturer.initials}</div>
          <div style="position:absolute;bottom:2px;right:2px;width:16px;height:16px;background:#4ade80;border-radius:50%;border:2px solid white;"></div>
        </div>
        <div>
          <div style="font-size:20px;font-weight:700;margin-bottom:4px;">${AppData.lecturer.fullName}</div>
          <div style="font-size:13px;opacity:0.85;margin-bottom:6px;">${AppData.lecturer.id} &bull; ${AppData.lecturer.faculty}</div>
          <span style="background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.3);border-radius:20px;padding:3px 10px;font-size:11px;font-weight:600;">Lecturer</span>
        </div>
      </div>
    </div>

    <div style="padding:20px 24px 100px;overflow-y:auto;">

      <!-- Stats -->
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px;">
        <div class="stat-card">
          <div class="stat-value" style="color:#2563eb;">4</div>
          <div class="stat-label">Subjects</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">156</div>
          <div class="stat-label">Students</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--green-600);">91%</div>
          <div class="stat-label">Avg Rate</div>
        </div>
      </div>

      <!-- Info -->
      <div class="profile-section">
        <h3>Staff Information</h3>
        ${[
          {icon:'fas fa-id-badge',   label:'Staff ID',    value: AppData.lecturer.id},
          {icon:'fas fa-envelope',   label:'Email',       value: AppData.lecturer.email},
          {icon:'fas fa-university', label:'Faculty',     value: AppData.lecturer.faculty},
          {icon:'fas fa-building',   label:'Department',  value: AppData.lecturer.department},
          {icon:'fas fa-phone',      label:'Office Tel',  value:'+254 67 52011'},
          {icon:'fas fa-door-open',  label:'Office Room', value: AppData.lecturer.office},
        ].map(item => `
        <div class="list-item">
          <div class="list-icon blue" style="background:#dbeafe;color:#2563eb;"><i class="${item.icon}"></i></div>
          <div class="list-content">
            <div class="list-subtitle">${item.label}</div>
            <div class="list-title" style="font-size:14px;">${item.value}</div>
          </div>
        </div>`).join('')}
      </div>

      <!-- Assigned Subjects -->
      <div class="profile-section">
        <h3>Assigned Subjects</h3>
        ${AppData.todayClasses.map(c => `
        <div class="list-item">
          <div class="list-icon green"><i class="fas fa-book"></i></div>
          <div class="list-content">
            <div class="list-title" style="font-size:14px;">${c.name}</div>
            <div class="list-subtitle">${c.code} &bull; ${c.time}</div>
          </div>
          <span class="badge badge-success">${c.room.split(',')[0]}</span>
        </div>`).join('')}
      </div>

      <!-- Security -->
      <div class="profile-section">
        <h3>Account Security</h3>
        ${[
          {icon:'fas fa-lock',       label:'Password',    value:'Last changed 14 days ago'},
          {icon:'fas fa-shield-alt', label:'2FA',         value:'Enabled via Authenticator App'},
          {icon:'fas fa-history',    label:'Last Login',  value:'Today, 08:45 AM'},
        ].map(item => `
        <div class="list-item">
          <div class="list-icon green"><i class="${item.icon}"></i></div>
          <div class="list-content">
            <div class="list-title" style="font-size:14px;">${item.label}</div>
            <div class="list-subtitle">${item.value}</div>
          </div>
          <i class="fas fa-chevron-right" style="color:var(--gray-400);font-size:12px;"></i>
        </div>`).join('')}
      </div>

      <button class="btn btn-danger btn-block" onclick="loadScreen('roleselect')">
        <i class="fas fa-sign-out-alt"></i> Sign Out
      </button>
    </div>

    <!-- Bottom Nav (lecturer) -->
    <div class="bottom-nav">
      <div class="bottom-nav-item" onclick="loadScreen('admin')">
        <i class="fas fa-tachometer-alt"></i><span>Dashboard</span>
      </div>
      <div class="bottom-nav-item" onclick="loadScreen('classreport')">
        <i class="fas fa-users"></i><span>Students</span>
      </div>
      <div class="bottom-nav-center">
        <div class="nav-fab" style="background:linear-gradient(135deg,#1d4ed8,#3b82f6);">
          <i class="fas fa-plus"></i>
        </div>
      </div>
      <div class="bottom-nav-item">
        <i class="fas fa-chart-line"></i><span>Analytics</span>
      </div>
      <div class="bottom-nav-item active">
        <i class="fas fa-user"></i><span>Profile</span>
      </div>
    </div>
  </div>`;
};

// ============================================
// FIREBASE SETUP GUIDE SCREEN
// ============================================
Screens.firebasesetup = function() {
  return `
  <div class="screen animate-fade" style="background:var(--gray-50);overflow-y:auto;">
    <div class="status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">
        <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
      </div>
    </div>
    <div class="header-bar">
      <button class="header-back"><i class="fas fa-arrow-left"></i></button>
      <span class="header-title">Firebase Setup</span>
      <div style="width:36px;"></div>
    </div>

    <!-- Status card -->
    <div style="margin:16px;padding:16px;background:${window._firebaseReady ? '#f0fdf4' : '#fef3c7'};border:1.5px solid ${window._firebaseReady ? '#bbf7d0' : '#fde68a'};border-radius:16px;">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
        <i class="fas fa-${window._firebaseReady ? 'check-circle' : 'exclamation-triangle'}" style="font-size:20px;color:${window._firebaseReady ? '#15803d' : '#d97706'};"></i>
        <span style="font-size:15px;font-weight:700;color:${window._firebaseReady ? '#15803d' : '#92400e'};">
          ${window._firebaseReady ? 'Firebase Connected!' : 'Firebase Not Connected'}
        </span>
      </div>
      <p style="font-size:13px;color:${window._firebaseReady ? '#166534' : '#78350f'};line-height:1.5;margin:0;">
        ${window._firebaseReady
          ? 'Your app is connected to Firebase project <strong>attendance-app-3716d</strong>. Real-time sync is active.'
          : 'The app is running in demo mode. Follow the steps below to connect Firebase and enable real account creation.'}
      </p>
    </div>

    <div style="padding:0 16px 32px;">

      <!-- Step 1 -->
      <div style="background:white;border-radius:16px;padding:18px;margin-bottom:12px;box-shadow:0 1px 4px rgba(0,0,0,0.06);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <div style="width:32px;height:32px;background:var(--green-600);border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:14px;flex-shrink:0;">1</div>
          <div style="font-size:15px;font-weight:700;color:var(--gray-900);">Enable Email/Password Authentication</div>
        </div>
        <div style="font-size:13px;color:var(--gray-600);line-height:1.7;padding-left:44px;">
          <p style="margin-bottom:8px;">This is the <strong>most important step</strong> - without it, no accounts can be created.</p>
          <ol style="padding-left:16px;margin:0;">
            <li>Go to <strong>Firebase Console</strong> &rarr; <a href="#" style="color:var(--green-600);font-weight:600;">console.firebase.google.com</a></li>
            <li>Select project <strong>attendance-app-3716d</strong></li>
            <li>Click <strong>Authentication</strong> in the left sidebar</li>
            <li>Click <strong>Get started</strong> (if first time)</li>
            <li>Click <strong>Sign-in method</strong> tab</li>
            <li>Click <strong>Email/Password</strong></li>
            <li>Toggle <strong>Enable</strong> to ON</li>
            <li>Click <strong>Save</strong></li>
          </ol>
        </div>
      </div>

      <!-- Step 2 -->
      <div style="background:white;border-radius:16px;padding:18px;margin-bottom:12px;box-shadow:0 1px 4px rgba(0,0,0,0.06);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <div style="width:32px;height:32px;background:var(--green-600);border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:14px;flex-shrink:0;">2</div>
          <div style="font-size:15px;font-weight:700;color:var(--gray-900);">Create Firestore Database</div>
        </div>
        <div style="font-size:13px;color:var(--gray-600);line-height:1.7;padding-left:44px;">
          <ol style="padding-left:16px;margin:0;">
            <li>In Firebase Console &rarr; <strong>Firestore Database</strong></li>
            <li>Click <strong>Create database</strong></li>
            <li>Choose <strong>Start in test mode</strong> (for now)</li>
            <li>Select region: <strong>europe-west1</strong> (closest to Kenya)</li>
            <li>Click <strong>Done</strong></li>
          </ol>
        </div>
      </div>

      <!-- Step 3 -->
      <div style="background:white;border-radius:16px;padding:18px;margin-bottom:12px;box-shadow:0 1px 4px rgba(0,0,0,0.06);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <div style="width:32px;height:32px;background:var(--green-600);border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:14px;flex-shrink:0;">3</div>
          <div style="font-size:15px;font-weight:700;color:var(--gray-900);">Deploy Security Rules</div>
        </div>
        <div style="font-size:13px;color:var(--gray-600);line-height:1.7;padding-left:44px;">
          <p style="margin-bottom:8px;">Run these commands in your project folder:</p>
          <div style="background:var(--gray-900);border-radius:10px;padding:12px 14px;font-family:monospace;font-size:12px;color:#4ade80;line-height:1.8;">
            npm install -g firebase-tools<br>
            firebase login<br>
            firebase init firestore<br>
            firebase deploy --only firestore:rules,firestore:indexes
          </div>
        </div>
      </div>

      <!-- Step 4 -->
      <div style="background:white;border-radius:16px;padding:18px;margin-bottom:12px;box-shadow:0 1px 4px rgba(0,0,0,0.06);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <div style="width:32px;height:32px;background:var(--green-600);border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:14px;flex-shrink:0;">4</div>
          <div style="font-size:15px;font-weight:700;color:var(--gray-900);">Seed Initial Data</div>
        </div>
        <div style="font-size:13px;color:var(--gray-600);line-height:1.7;padding-left:44px;">
          <p style="margin-bottom:8px;">After connecting, open browser DevTools (F12) and run:</p>
          <div style="background:var(--gray-900);border-radius:10px;padding:12px 14px;font-family:monospace;font-size:12px;color:#4ade80;">
            FirebaseService.seedDatabase()
          </div>
          <p style="margin-top:8px;">This creates sample students, classes, and GPS coordinates.</p>
        </div>
      </div>

      <!-- Step 5 - Serve properly -->
      <div style="background:white;border-radius:16px;padding:18px;margin-bottom:12px;box-shadow:0 1px 4px rgba(0,0,0,0.06);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <div style="width:32px;height:32px;background:#f59e0b;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:14px;flex-shrink:0;">!</div>
          <div style="font-size:15px;font-weight:700;color:var(--gray-900);">Serve via HTTP (not file://)</div>
        </div>
        <div style="font-size:13px;color:var(--gray-600);line-height:1.7;padding-left:44px;">
          <p style="margin-bottom:8px;">Firebase Auth requires the app to be served over HTTP/HTTPS, not opened directly as a file. Use one of these:</p>
          <div style="background:var(--gray-900);border-radius:10px;padding:12px 14px;font-family:monospace;font-size:12px;color:#4ade80;line-height:1.8;">
            <span style="color:#9ca3af;"># Option 1: Firebase Hosting</span><br>
            firebase serve<br><br>
            <span style="color:#9ca3af;"># Option 2: VS Code Live Server</span><br>
            <span style="color:#fbbf24;">Install "Live Server" extension, right-click index.html</span><br><br>
            <span style="color:#9ca3af;"># Option 3: Python</span><br>
            python -m http.server 5000
          </div>
          <p style="margin-top:8px;">Then open: <strong>http://localhost:5000</strong></p>
        </div>
      </div>

      <!-- Quick test -->
      <div style="background:var(--green-50);border:1.5px solid var(--green-200);border-radius:16px;padding:18px;margin-bottom:12px;">
        <div style="font-size:14px;font-weight:700;color:var(--green-800);margin-bottom:8px;">
          <i class="fas fa-flask"></i> Quick Connection Test
        </div>
        <p style="font-size:13px;color:var(--green-700);margin-bottom:12px;">Open browser DevTools Console (F12) and check:</p>
        <div style="background:white;border-radius:10px;padding:12px;font-family:monospace;font-size:12px;color:var(--gray-700);line-height:1.8;">
          window._firebaseReady  <span style="color:var(--green-600);">// should be true</span><br>
          firebase.apps.length   <span style="color:var(--green-600);">// should be 1</span><br>
          window.auth            <span style="color:var(--green-600);">// should be an object</span>
        </div>
      </div>

      <button class="btn btn-primary btn-block" onclick="loadScreen('roleselect')" style="margin-top:8px;">
        <i class="fas fa-arrow-left"></i> Back to Login
      </button>
    </div>
  </div>`;
};

// ============================================
// BIOMETRIC SCREEN
// ============================================
Screens.biometric = function() {
  return `
  <div class="screen biometric-screen animate-fade">
    <div class="status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">
        <i class="fas fa-signal"></i>
        <i class="fas fa-wifi"></i>
        <i class="fas fa-battery-three-quarters"></i>
      </div>
    </div>
    <div class="header-bar">
      <button class="header-back"><i class="fas fa-arrow-left"></i></button>
      <span class="header-title">Verify Identity</span>
      <div style="width:36px;"></div>
    </div>
    <div class="biometric-content">
      <div class="biometric-icon-wrapper">
        <div class="biometric-ring"></div>
        <div class="biometric-icon">
          <i class="fas fa-fingerprint"></i>
        </div>
      </div>
      <h2 class="biometric-title">Touch to Authenticate</h2>
      <p class="biometric-text">Place your registered finger on the sensor to verify your identity and prevent proxy attendance.</p>
      <div style="margin-top:32px;display:flex;flex-direction:column;gap:12px;width:100%;">
        <div class="security-badge">
          <i class="fas fa-shield-alt"></i>
          <span>Anti-proxy protection enabled</span>
        </div>
        <div class="security-badge">
          <i class="fas fa-map-marker-alt"></i>
          <span>GPS location will be verified</span>
        </div>
        <div class="security-badge">
          <i class="fas fa-clock"></i>
          <span>Timestamp recorded automatically</span>
        </div>
      </div>
    </div>
    <div class="biometric-actions">
      <button class="btn btn-secondary btn-block" style="margin-bottom:12px;">
        <i class="fas fa-camera"></i> Use Face ID Instead
      </button>
      <button class="btn btn-ghost btn-block" style="font-size:13px;color:var(--gray-500);">
        Having trouble? Contact Admin
      </button>
    </div>
  </div>`;
};

// ============================================
// FORGOT PASSWORD SCREEN
// ============================================
Screens.forgot = function() {
  return `
  <div class="screen animate-fade" style="background:white;">
    <div class="status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">
        <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
      </div>
    </div>
    <div class="header-bar">
      <button class="header-back"><i class="fas fa-arrow-left"></i></button>
      <span class="header-title">Reset Password</span>
      <div style="width:36px;"></div>
    </div>
    <div style="padding:32px 24px;">
      <div style="text-align:center;margin-bottom:32px;">
        <div style="width:80px;height:80px;background:var(--green-100);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;font-size:32px;color:var(--green-600);">
          <i class="fas fa-key"></i>
        </div>
        <h2 style="font-size:22px;font-weight:700;color:var(--gray-900);margin-bottom:8px;">Forgot Password?</h2>
        <p style="font-size:14px;color:var(--gray-500);line-height:1.6;">Enter your student email and we will send you a secure reset link.</p>
      </div>
      <div class="input-group">
        <label class="input-label">University Email</label>
        <div class="input-wrapper">
          <i class="fas fa-envelope input-icon"></i>
          <input class="input-field" type="email" placeholder="washington.adiado@students.jkuat.ac.ke"/>
        </div>
      </div>
      <div class="input-group">
        <label class="input-label">Student ID (for verification)</label>
        <div class="input-wrapper">
          <i class="fas fa-id-card input-icon"></i>
          <input class="input-field" type="text" placeholder="SCT221-XXXX/YYYY"/>
        </div>
      </div>
      <button class="btn btn-primary btn-block btn-lg" style="margin-top:8px;">
        <i class="fas fa-paper-plane"></i> Send Reset Link
      </button>
      <div style="text-align:center;margin-top:20px;">
        <p style="font-size:13px;color:var(--gray-500);">Remember your password? <a href="#" style="color:var(--green-600);font-weight:600;text-decoration:none;">Sign In</a></p>
      </div>
      <div style="margin-top:32px;padding:16px;background:var(--gray-50);border-radius:var(--radius-lg);border:1px solid var(--gray-200);">
        <p style="font-size:12px;color:var(--gray-500);text-align:center;line-height:1.6;">
          <i class="fas fa-info-circle" style="color:var(--green-600);"></i>
          Reset links expire in 30 minutes. Contact your faculty admin if you continue to have issues.
        </p>
      </div>
    </div>
  </div>`;
};

// ============================================
// DASHBOARD SCREEN
// ============================================
Screens.dashboard = function() {
  const s = AppData.student;
  const cls = AppData.todayClasses[0];
  return `
  <div class="screen dashboard-screen animate-fade">
    <div class="dashboard-hero">
      <div class="status-bar dark" style="padding:14px 0 8px;">
        <span class="status-time">9:41</span>
        <div class="status-icons">
          <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
        </div>
      </div>
      <div class="dashboard-greeting">
        <div class="greeting-text">
          <h2>Good Morning, ${s.firstName}! 👋</h2>
          <p>Monday, 11 May 2026</p>
        </div>
        <div style="position:relative;">
          <div class="avatar-placeholder avatar-md" style="font-size:18px;">${s.initials}</div>
          <div style="position:absolute;bottom:0;right:0;width:14px;height:14px;background:#4ade80;border-radius:50%;border:2px solid white;"></div>
        </div>
      </div>
      <div class="dashboard-stats">
        <div class="stat-box">
          <div class="stat-box-value">${s.attendanceRate}%</div>
          <div class="stat-box-label">Attendance</div>
        </div>
        <div class="stat-box">
          <div class="stat-box-value">${s.attended}</div>
          <div class="stat-box-label">Present</div>
        </div>
        <div class="stat-box">
          <div class="stat-box-value">${s.absent}</div>
          <div class="stat-box-label">Absent</div>
        </div>
      </div>
    </div>

    <div class="screen-content dashboard-body">
      <!-- Current Class Card -->
      <div class="quick-action-card">
        <div class="quick-action-header">
          <div class="quick-action-icon">
            <i class="fas fa-chalkboard-teacher"></i>
          </div>
          <div class="quick-action-info">
            <h3>${cls.name}</h3>
            <p>${cls.code} &bull; ${cls.time}</p>
          </div>
          <span class="badge badge-success badge-dot">Ongoing</span>
        </div>
        <div class="gps-status active">
          <i class="fas fa-map-marker-alt"></i>
          <span><strong>GPS Verified</strong> &mdash; You are inside classroom range (12m)</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;font-size:13px;color:var(--gray-600);">
          <i class="fas fa-map-pin" style="color:var(--green-600);"></i>
          <span>${cls.room} &bull; ${cls.building}</span>
        </div>
        <button class="btn btn-primary btn-block" onclick="loadScreen('gps')">
          <i class="fas fa-map-marker-alt"></i> Sign Attendance Now
        </button>
      </div>

      <!-- Today's Schedule -->
      <div class="section-header">
        <span class="section-title">Today's Classes</span>
        <a class="section-link" onclick="loadScreen('schedule')">View All</a>
      </div>
      ${AppData.todayClasses.map((c, i) => `
      <div class="class-card" style="animation-delay:${i*0.1}s;">
        <div class="class-card-header">
          <div>
            <div class="class-time"><i class="fas fa-clock"></i> ${c.time}</div>
            <div class="class-title">${c.name}</div>
            <div class="class-subtitle">${c.code} &bull; ${c.lecturer}</div>
          </div>
          ${c.status === 'ongoing' ? '<span class="badge badge-success badge-dot">Ongoing</span>' :
            c.status === 'completed' ? '<span class="badge badge-gray">Done</span>' :
            '<span class="badge badge-info">Upcoming</span>'}
        </div>
        <div class="class-footer">
          <div class="class-location">
            <i class="fas fa-map-pin" style="color:var(--green-600);"></i>
            <span>${c.room}</span>
          </div>
          ${c.attendanceStatus === 'not_signed' ?
            '<button class="btn btn-sm btn-primary" onclick="loadScreen(\'gps\')"><i class="fas fa-check"></i> Sign</button>' :
            '<span class="badge badge-gray">Pending</span>'}
        </div>
      </div>`).join('')}

      <!-- Attendance Overview -->
      <div class="section-header" style="margin-top:20px;">
        <span class="section-title">This Month</span>
        <a class="section-link" onclick="loadScreen('reports')">Reports</a>
      </div>
      <div class="card card-green" style="margin-bottom:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
          <span style="font-size:14px;font-weight:600;color:var(--gray-700);">Attendance Rate</span>
          <span style="font-size:22px;font-weight:800;color:var(--green-700);">${s.attendanceRate}%</span>
        </div>
        <div class="progress-bar thick">
          <div class="progress-fill" style="width:${s.attendanceRate}%;"></div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:10px;font-size:12px;color:var(--gray-500);">
          <span>${s.attended} classes attended</span>
          <span>${s.absent} absent</span>
        </div>
      </div>
    </div>

    <!-- Bottom Nav -->
    <div class="bottom-nav">
      <div class="bottom-nav-item active" onclick="loadScreen('dashboard')">
        <i class="fas fa-home"></i><span>Home</span>
      </div>
      <div class="bottom-nav-item" onclick="loadScreen('schedule')">
        <i class="fas fa-calendar-alt"></i><span>Schedule</span>
      </div>
      <div class="bottom-nav-center">
        <div class="nav-fab" onclick="loadScreen('gps')">
          <i class="fas fa-map-marker-alt"></i>
        </div>
      </div>
      <div class="bottom-nav-item" onclick="loadScreen('reports')">
        <i class="fas fa-chart-bar"></i><span>Reports</span>
      </div>
      <div class="bottom-nav-item" onclick="loadScreen('profile')">
        <i class="fas fa-user"></i><span>Profile</span>
      </div>
    </div>
  </div>`;
};

// ============================================
// SCHEDULE SCREEN
// ============================================
Screens.schedule = function() {
  return `
  <div class="screen schedule-screen animate-fade">
    <div class="status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">
        <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
      </div>
    </div>
    <div class="schedule-header">
      <div class="schedule-date">
        <h2>Class Schedule</h2>
        <p>Week 19 &bull; May 11–17, 2026</p>
      </div>
      <div class="schedule-tabs">
        ${AppData.weekDays.map((day, i) => `
        <button class="schedule-tab ${i === 0 ? 'active' : ''}">${day}</button>
        `).join('')}
      </div>
    </div>
    <div class="screen-content schedule-body">
      ${AppData.todayClasses.map((c, i) => `
      <div class="class-card" style="animation:slideUp 0.4s ease ${i*0.08}s backwards;">
        <div class="class-card-header">
          <div style="flex:1;">
            <div class="class-time"><i class="fas fa-clock"></i> ${c.time}</div>
            <div class="class-title">${c.name}</div>
            <div class="class-subtitle">${c.code} &bull; ${c.lecturer}</div>
          </div>
          ${c.status === 'ongoing' ? '<span class="badge badge-success badge-dot">Now</span>' : ''}
        </div>
        <div class="class-footer">
          <div class="class-location">
            <i class="fas fa-map-pin" style="color:var(--green-600);"></i>
            <span>${c.room}</span>
          </div>
          <button class="btn btn-sm btn-secondary" onclick="loadScreen('gps')">
            <i class="fas fa-info-circle"></i> Details
          </button>
        </div>
      </div>
      `).join('')}
      <div style="text-align:center;padding:32px 0;color:var(--gray-400);">
        <i class="fas fa-check-circle" style="font-size:32px;margin-bottom:12px;"></i>
        <p style="font-size:14px;">That's all for today!</p>
      </div>
    </div>
    <div class="bottom-nav">
      <div class="bottom-nav-item" onclick="loadScreen('dashboard')">
        <i class="fas fa-home"></i><span>Home</span>
      </div>
      <div class="bottom-nav-item active">
        <i class="fas fa-calendar-alt"></i><span>Schedule</span>
      </div>
      <div class="bottom-nav-center">
        <div class="nav-fab" onclick="loadScreen('gps')">
          <i class="fas fa-map-marker-alt"></i>
        </div>
      </div>
      <div class="bottom-nav-item" onclick="loadScreen('reports')">
        <i class="fas fa-chart-bar"></i><span>Reports</span>
      </div>
      <div class="bottom-nav-item" onclick="loadScreen('profile')">
        <i class="fas fa-user"></i><span>Profile</span>
      </div>
    </div>
  </div>`;
};

// ============================================
// GPS ATTENDANCE SCREEN
// ============================================
// GPS ATTENDANCE SCREEN  — Real Leaflet Map
// Geofence radius: 100 metres
// ============================================
Screens.gps = function() {
  const cls = AppData.todayClasses[0];
  return `
  <div class="screen gps-screen animate-fade" style="display:flex;flex-direction:column;background:#f8fafc;">

    <!-- Top bar overlaid on map -->
    <div style="position:absolute;top:0;left:0;right:0;z-index:1000;pointer-events:none;">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 20px 0;">
        <span style="font-size:15px;font-weight:700;color:#111827;background:rgba(255,255,255,0.92);padding:4px 10px;border-radius:20px;backdrop-filter:blur(8px);box-shadow:0 2px 8px rgba(0,0,0,0.12);">9:41</span>
        <div style="display:flex;align-items:center;gap:5px;background:rgba(255,255,255,0.92);padding:4px 10px;border-radius:20px;backdrop-filter:blur(8px);box-shadow:0 2px 8px rgba(0,0,0,0.12);font-size:12px;color:#374151;">
          <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 16px;pointer-events:all;">
        <button onclick="loadScreen('dashboard')" style="width:38px;height:38px;background:white;border:none;border-radius:50%;box-shadow:0 2px 10px rgba(0,0,0,0.15);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#374151;font-size:14px;">
          <i class="fas fa-arrow-left"></i>
        </button>
        <div style="background:white;border-radius:20px;padding:8px 16px;box-shadow:0 2px 10px rgba(0,0,0,0.15);font-size:14px;font-weight:700;color:#111827;">
          <i class="fas fa-map-marker-alt" style="color:var(--green-600);margin-right:6px;"></i>GPS Attendance
        </div>
        <button id="gps-locate-btn" title="Re-centre map" style="width:38px;height:38px;background:white;border:none;border-radius:50%;box-shadow:0 2px 10px rgba(0,0,0,0.15);cursor:pointer;display:flex;align-items:center;justify-content:center;color:var(--green-600);font-size:14px;">
          <i class="fas fa-crosshairs"></i>
        </button>
      </div>
    </div>

    <!-- ===== LEAFLET MAP ===== -->
    <div id="attendance-map" style="flex:1;min-height:0;width:100%;z-index:1;"></div>

    <!-- Floating distance badge (updated by JS) -->
    <div id="gps-distance-badge" style="
      position:absolute;bottom:310px;left:50%;transform:translateX(-50%);
      background:white;border-radius:14px;padding:9px 18px;
      box-shadow:0 4px 20px rgba(0,0,0,0.18);
      font-size:13px;font-weight:700;
      display:flex;align-items:center;gap:8px;
      z-index:1000;white-space:nowrap;
      transition:all 0.3s ease;
    ">
      <i class="fas fa-spinner fa-spin" style="color:var(--green-500);"></i>
      <span id="gps-distance-text">Acquiring GPS…</span>
    </div>

    <!-- ===== BOTTOM INFO PANEL ===== -->
    <div style="
      background:white;
      border-radius:28px 28px 0 0;
      padding:20px 20px 28px;
      box-shadow:0 -8px 30px rgba(0,0,0,0.10);
      z-index:500;
      flex-shrink:0;
    ">
      <!-- Class info -->
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
        <div style="width:48px;height:48px;background:var(--green-100);border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:20px;color:var(--green-600);flex-shrink:0;">
          <i class="fas fa-chalkboard-teacher"></i>
        </div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${cls.name}</div>
          <div style="font-size:12px;color:#6b7280;margin-top:2px;">${cls.code} &bull; ${cls.time} &bull; ${cls.room}</div>
        </div>
        <span class="badge badge-success badge-dot" style="flex-shrink:0;">Live</span>
      </div>

      <!-- Verification checklist -->
      <div style="background:#f9fafb;border-radius:14px;padding:14px;margin-bottom:16px;border:1px solid #f3f4f6;">

        <!-- GPS row -->
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
          <div style="width:34px;height:34px;background:white;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(0,0,0,0.1);flex-shrink:0;">
            <i class="fas fa-map-marker-alt" style="color:var(--green-600);font-size:13px;"></i>
          </div>
          <div style="flex:1;">
            <div id="gps-check-label" style="font-size:13px;font-weight:600;color:#111827;">Checking location…</div>
            <div id="gps-check-sub"   style="font-size:11px;color:#6b7280;margin-top:1px;">Geofence radius: 100 metres</div>
          </div>
          <div id="gps-check-icon"><i class="fas fa-spinner fa-spin" style="color:#9ca3af;font-size:16px;"></i></div>
        </div>

        <!-- Biometric row -->
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
          <div style="width:34px;height:34px;background:white;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(0,0,0,0.1);flex-shrink:0;">
            <i class="fas fa-fingerprint" style="color:var(--green-600);font-size:13px;"></i>
          </div>
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:600;color:#111827;">Biometric Required</div>
            <div style="font-size:11px;color:#6b7280;margin-top:1px;">Fingerprint or Face ID</div>
          </div>
          <i class="fas fa-circle" style="color:#d1d5db;font-size:16px;"></i>
        </div>

        <!-- Time row -->
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:34px;height:34px;background:white;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(0,0,0,0.1);flex-shrink:0;">
            <i class="fas fa-clock" style="color:var(--green-600);font-size:13px;"></i>
          </div>
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:600;color:#111827;">Sign-in Window Open</div>
            <div style="font-size:11px;color:#6b7280;margin-top:1px;">Closes at 08:30 AM</div>
          </div>
          <i class="fas fa-check-circle" style="color:var(--green-500);font-size:16px;"></i>
        </div>
      </div>

      <!-- Sign button — disabled until GPS confirmed inside -->
      <button id="gps-sign-btn" class="btn btn-primary btn-block btn-lg" disabled style="opacity:0.5;cursor:not-allowed;">
        <i class="fas fa-spinner fa-spin"></i> Locating you…
      </button>
    </div>
  </div>`;
};

// ============================================
// SUCCESS SCREEN
// ============================================
Screens.success = function() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-MY', {hour:'2-digit',minute:'2-digit'});
  return `
  <div class="screen success-screen animate-fade">
    <div class="status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">
        <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
      </div>
    </div>

    <!-- Confetti dots -->
    <div class="success-confetti" style="top:15%;left:20%;animation-delay:0s;background:#4ade80;width:10px;height:10px;"></div>
    <div class="success-confetti" style="top:20%;right:25%;animation-delay:0.3s;background:#fbbf24;width:8px;height:8px;"></div>
    <div class="success-confetti" style="top:30%;left:15%;animation-delay:0.6s;background:#60a5fa;width:6px;height:6px;"></div>
    <div class="success-confetti" style="top:25%;right:15%;animation-delay:0.9s;background:#f472b6;width:10px;height:10px;"></div>

    <div class="success-animation">
      <div class="success-circle">
        <i class="fas fa-check"></i>
      </div>
    </div>

    <h1 class="success-title">Attendance Signed!</h1>
    <p class="success-message">Your attendance has been successfully recorded and verified. Great job showing up!</p>

    <div class="success-details" style="width:calc(100% - 48px);">
      <div class="success-detail-row">
        <span class="success-detail-label"><i class="fas fa-book" style="color:var(--green-600);margin-right:6px;"></i>Subject</span>
        <span class="success-detail-value">Data Structures & Algorithms</span>
      </div>
      <div class="success-detail-row">
        <span class="success-detail-label"><i class="fas fa-clock" style="color:var(--green-600);margin-right:6px;"></i>Time</span>
        <span class="success-detail-value">${timeStr} AM</span>
      </div>
      <div class="success-detail-row">
        <span class="success-detail-label"><i class="fas fa-map-marker-alt" style="color:var(--green-600);margin-right:6px;"></i>Location</span>
        <span class="success-detail-value">SCB Block, Room 204 ✓</span>
      </div>
      <div class="success-detail-row">
        <span class="success-detail-label"><i class="fas fa-fingerprint" style="color:var(--green-600);margin-right:6px;"></i>Method</span>
        <span class="success-detail-value">GPS + Biometric</span>
      </div>
      <div class="success-detail-row">
        <span class="success-detail-label"><i class="fas fa-shield-alt" style="color:var(--green-600);margin-right:6px;"></i>Status</span>
        <span class="success-detail-value" style="color:var(--green-600);">Verified &amp; Secure</span>
      </div>
    </div>

    <div style="display:flex;gap:12px;width:calc(100% - 48px);">
      <button class="btn btn-secondary" style="flex:1;" onclick="loadScreen('reports')">
        <i class="fas fa-chart-bar"></i> View Report
      </button>
      <button class="btn btn-primary" style="flex:1;" onclick="loadScreen('dashboard')">
        <i class="fas fa-home"></i> Dashboard
      </button>
    </div>
  </div>`;
};

// ============================================
// OUTSIDE RANGE SCREEN
// ============================================
Screens.outside = function() {
  return `
  <div class="screen outside-screen animate-fade">
    <div class="status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">
        <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
      </div>
    </div>

    <div class="outside-icon">
      <i class="fas fa-map-marker-times"></i>
    </div>

    <h1 class="outside-title">Outside Classroom</h1>
    <p class="outside-message">You are not within the required GPS range to sign attendance. Please move closer to the classroom.</p>

    <div class="outside-distance" style="width:calc(100% - 48px);">
      <strong>247m away</strong>
      <span>Required: within 100m of SCB Block, Room 204</span>
    </div>

    <div style="width:calc(100% - 48px);margin-bottom:24px;">
      <div style="background:#fee2e2;border:1.5px solid #fecaca;border-radius:var(--radius-lg);padding:16px;">
        <div style="display:flex;align-items:flex-start;gap:10px;">
          <i class="fas fa-exclamation-triangle" style="color:#dc2626;font-size:16px;margin-top:2px;"></i>
          <div>
            <p style="font-size:14px;font-weight:600;color:#991b1b;margin-bottom:4px;">Proxy Attendance Blocked</p>
            <p style="font-size:12px;color:#b91c1c;line-height:1.5;">Attendance can only be signed when you are physically present inside the classroom. This attempt has been logged.</p>
          </div>
        </div>
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:12px;width:calc(100% - 48px);">
      <button class="btn btn-primary btn-block" onclick="loadScreen('gps')">
        <i class="fas fa-redo"></i> Try Again
      </button>
      <button class="btn btn-ghost btn-block" onclick="loadScreen('dashboard')">
        <i class="fas fa-home"></i> Back to Dashboard
      </button>
    </div>
  </div>`;
};

// ============================================
// REPORTS SCREEN
// ============================================
Screens.reports = function() {
  const s = AppData.student;
  return `
  <div class="screen reports-screen animate-fade">
    <div class="status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">
        <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
      </div>
    </div>
    <div class="reports-summary">
      <h2>My Attendance Reports</h2>
      <div class="reports-grid">
        <div class="stat-card" style="background:var(--grad-primary);color:white;border:none;">
          <div class="stat-value" style="color:white;">${s.attendanceRate}%</div>
          <div class="stat-label" style="color:rgba(255,255,255,0.85);">Overall Rate</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--green-600);">${s.attended}</div>
          <div class="stat-label">Present</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:#dc2626;">${s.absent}</div>
          <div class="stat-label">Absent</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:#d97706;">${s.late}</div>
          <div class="stat-label">Late</div>
        </div>
      </div>
    </div>

    <div class="screen-content reports-body">
      <!-- Monthly Dot Calendar -->
      <div class="card" style="margin-bottom:16px;">
        <div class="section-header">
          <span class="section-title">May 2026</span>
          <div style="display:flex;gap:8px;">
            <span class="badge badge-success" style="font-size:10px;">P</span>
            <span class="badge badge-danger" style="font-size:10px;">A</span>
            <span class="badge badge-warning" style="font-size:10px;">L</span>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-bottom:8px;">
          ${['S','M','T','W','T','F','S'].map(d => `<div style="text-align:center;font-size:10px;font-weight:600;color:var(--gray-400);padding:4px 0;">${d}</div>`).join('')}
        </div>
        <div class="dot-grid">
          ${AppData.monthDots.map((status, i) => {
            const day = i + 1;
            const cls = status === 'present' ? 'dot-present' :
                        status === 'absent'  ? 'dot-absent'  :
                        status === 'late'    ? 'dot-late'    :
                        status === 'today'   ? 'dot-today'   : 'dot-holiday';
            return `<div class="dot ${cls}" title="May ${day}">${day}</div>`;
          }).join('')}
        </div>
      </div>

      <!-- Subject Breakdown -->
      <div class="section-header">
        <span class="section-title">By Subject</span>
      </div>
      ${AppData.subjectAttendance.map(sub => `
      <div class="card" style="margin-bottom:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <div>
            <div style="font-size:15px;font-weight:700;color:var(--gray-900);">${sub.name}</div>
            <div style="font-size:12px;color:var(--gray-500);">${sub.code} &bull; ${sub.attended}/${sub.total} classes</div>
          </div>
          <span style="font-size:20px;font-weight:800;color:${sub.rate >= 80 ? 'var(--green-600)' : '#d97706'};">${sub.rate}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${sub.rate}%;background:${sub.color};"></div>
        </div>
        ${sub.rate < 80 ? '<p style="font-size:11px;color:#d97706;margin-top:6px;"><i class="fas fa-exclamation-triangle"></i> Below 80% threshold – attend more classes</p>' : ''}
      </div>
      `).join('')}

      <!-- Downloadable Reports -->
      <div class="section-header" style="margin-top:8px;">
        <span class="section-title">Generated Reports</span>
      </div>
      ${AppData.reports.map(r => `
      <div class="report-card">
        <div class="report-card-header">
          <div class="report-icon">
            <i class="fas fa-file-alt"></i>
          </div>
          <div style="flex:1;">
            <div class="report-title">${r.title}</div>
            <div class="report-date">Generated ${r.generated}</div>
          </div>
          <button class="btn btn-sm btn-secondary">
            <i class="fas fa-download"></i>
          </button>
        </div>
        <div class="report-stats">
          <div class="report-stat">
            <div class="report-stat-value" style="color:var(--green-600);">${r.present}</div>
            <div class="report-stat-label">Present</div>
          </div>
          <div class="report-stat">
            <div class="report-stat-value" style="color:#dc2626;">${r.absent}</div>
            <div class="report-stat-label">Absent</div>
          </div>
          <div class="report-stat">
            <div class="report-stat-value" style="color:#d97706;">${r.late}</div>
            <div class="report-stat-label">Late</div>
          </div>
          <div class="report-stat">
            <div class="report-stat-value">${r.rate}%</div>
            <div class="report-stat-label">Rate</div>
          </div>
        </div>
      </div>
      `).join('')}
    </div>

    <div class="bottom-nav">
      <div class="bottom-nav-item" onclick="loadScreen('dashboard')">
        <i class="fas fa-home"></i><span>Home</span>
      </div>
      <div class="bottom-nav-item" onclick="loadScreen('schedule')">
        <i class="fas fa-calendar-alt"></i><span>Schedule</span>
      </div>
      <div class="bottom-nav-center">
        <div class="nav-fab" onclick="loadScreen('gps')">
          <i class="fas fa-map-marker-alt"></i>
        </div>
      </div>
      <div class="bottom-nav-item active">
        <i class="fas fa-chart-bar"></i><span>Reports</span>
      </div>
      <div class="bottom-nav-item" onclick="loadScreen('profile')">
        <i class="fas fa-user"></i><span>Profile</span>
      </div>
    </div>
  </div>`;
};

// ============================================
// ANALYTICS SCREEN
// ============================================
Screens.analytics = function() {
  const maxVal = Math.max(...AppData.weeklyChart.map(d => d.value || 1));
  return `
  <div class="screen analytics-screen animate-fade">
    <div class="status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">
        <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
      </div>
    </div>
    <div class="analytics-header">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <h2 style="font-size:20px;font-weight:700;color:var(--gray-900);">Analytics</h2>
        <button class="btn btn-sm btn-secondary"><i class="fas fa-download"></i> Export</button>
      </div>
      <div class="analytics-period">
        <button class="period-btn active">Week</button>
        <button class="period-btn">Month</button>
        <button class="period-btn">Semester</button>
      </div>
    </div>

    <div class="screen-content analytics-body">

      <!-- Donut Chart Card -->
      <div class="chart-card">
        <h3>Attendance Overview</h3>
        <div style="display:flex;align-items:center;gap:24px;">
          <!-- SVG Donut -->
          <div style="position:relative;flex-shrink:0;">
            <svg width="110" height="110" viewBox="0 0 110 110">
              <!-- Background circle -->
              <circle cx="55" cy="55" r="42" fill="none" stroke="#f3f4f6" stroke-width="14"/>
              <!-- Present arc (87%) -->
              <circle cx="55" cy="55" r="42" fill="none" stroke="#22c55e" stroke-width="14"
                stroke-dasharray="${(87/100)*263.9} ${263.9}"
                stroke-dashoffset="0" stroke-linecap="round"
                transform="rotate(-90 55 55)"/>
              <!-- Absent arc (9%) -->
              <circle cx="55" cy="55" r="42" fill="none" stroke="#ef4444" stroke-width="14"
                stroke-dasharray="${(9/100)*263.9} ${263.9}"
                stroke-dashoffset="${-(87/100)*263.9}" stroke-linecap="round"
                transform="rotate(-90 55 55)"/>
              <!-- Late arc (4%) -->
              <circle cx="55" cy="55" r="42" fill="none" stroke="#f59e0b" stroke-width="14"
                stroke-dasharray="${(4/100)*263.9} ${263.9}"
                stroke-dashoffset="${-((87+9)/100)*263.9}" stroke-linecap="round"
                transform="rotate(-90 55 55)"/>
            </svg>
            <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;">
              <span style="font-size:22px;font-weight:800;color:var(--gray-900);">87%</span>
              <span style="font-size:10px;color:var(--gray-500);">Overall</span>
            </div>
          </div>
          <div style="flex:1;">
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <div style="width:12px;height:12px;border-radius:50%;background:#22c55e;"></div>
                  <span style="font-size:13px;color:var(--gray-600);">Present</span>
                </div>
                <span style="font-size:14px;font-weight:700;color:var(--gray-900);">42 (87%)</span>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <div style="width:12px;height:12px;border-radius:50%;background:#ef4444;"></div>
                  <span style="font-size:13px;color:var(--gray-600);">Absent</span>
                </div>
                <span style="font-size:14px;font-weight:700;color:var(--gray-900);">6 (9%)</span>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <div style="width:12px;height:12px;border-radius:50%;background:#f59e0b;"></div>
                  <span style="font-size:13px;color:var(--gray-600);">Late</span>
                </div>
                <span style="font-size:14px;font-weight:700;color:var(--gray-900);">3 (4%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Weekly Bar Chart -->
      <div class="chart-card">
        <h3>Weekly Attendance</h3>
        <div style="display:flex;align-items:flex-end;gap:8px;height:100px;margin-bottom:8px;">
          ${AppData.weeklyChart.map((d, i) => `
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span style="font-size:10px;font-weight:600;color:${d.value > 0 ? 'var(--green-600)' : 'var(--gray-400)'};">${d.label}</span>
            <div style="width:100%;height:${Math.max(d.value * 0.8, 4)}px;background:${i === 0 ? 'var(--grad-primary)' : d.value > 0 ? 'var(--green-200)' : 'var(--gray-100)'};border-radius:4px 4px 0 0;transition:height 0.6s ease;"></div>
          </div>
          `).join('')}
        </div>
        <div style="display:flex;justify-content:space-around;">
          ${AppData.weeklyChart.map(d => `<span style="font-size:11px;color:var(--gray-500);font-weight:500;">${d.day}</span>`).join('')}
        </div>
      </div>

      <!-- Subject Performance -->
      <div class="chart-card">
        <h3>Subject Performance</h3>
        ${AppData.subjectAttendance.map(sub => `
        <div style="margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
            <span style="font-size:13px;font-weight:600;color:var(--gray-800);">${sub.name}</span>
            <span style="font-size:13px;font-weight:700;color:${sub.rate >= 80 ? 'var(--green-600)' : '#d97706'};">${sub.rate}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${sub.rate}%;background:${sub.color};"></div>
          </div>
        </div>
        `).join('')}
      </div>

      <!-- Streak Card -->
      <div class="card card-gradient" style="margin-bottom:16px;">
        <div style="display:flex;align-items:center;gap:16px;">
          <div style="font-size:40px;">🔥</div>
          <div>
            <div style="font-size:28px;font-weight:800;color:white;">7 Days</div>
            <div style="font-size:14px;color:rgba(255,255,255,0.85);">Current attendance streak</div>
          </div>
        </div>
      </div>

    </div>

    <div class="bottom-nav">
      <div class="bottom-nav-item" onclick="loadScreen('dashboard')">
        <i class="fas fa-home"></i><span>Home</span>
      </div>
      <div class="bottom-nav-item" onclick="loadScreen('schedule')">
        <i class="fas fa-calendar-alt"></i><span>Schedule</span>
      </div>
      <div class="bottom-nav-center">
        <div class="nav-fab" onclick="loadScreen('gps')">
          <i class="fas fa-map-marker-alt"></i>
        </div>
      </div>
      <div class="bottom-nav-item active">
        <i class="fas fa-chart-bar"></i><span>Analytics</span>
      </div>
      <div class="bottom-nav-item" onclick="loadScreen('profile')">
        <i class="fas fa-user"></i><span>Profile</span>
      </div>
    </div>
  </div>`;
};

// ============================================
// ADMIN DASHBOARD SCREEN
// ============================================
Screens.admin = function() {
  return `
  <div class="screen admin-screen animate-fade">
    <div class="admin-header">
      <div class="status-bar dark" style="padding:14px 0 8px;">
        <span class="status-time">9:41</span>
        <div class="status-icons">
          <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
        <div>
          <h1>Lecturer Dashboard</h1>
          <p>${AppData.lecturer.fullName} &bull; ${AppData.lecturer.faculty}</p>
        </div>
        <div class="avatar-placeholder avatar-md" style="font-size:16px;background:rgba(255,255,255,0.2);">${AppData.lecturer.initials}</div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
        <div class="stat-box">
          <div class="stat-box-value">4</div>
          <div class="stat-box-label">Classes Today</div>
        </div>
        <div class="stat-box">
          <div class="stat-box-value">156</div>
          <div class="stat-box-label">Students</div>
        </div>
        <div class="stat-box">
          <div class="stat-box-value">91%</div>
          <div class="stat-box-label">Avg Rate</div>
        </div>
      </div>
    </div>

    <div class="screen-content admin-body">

      <!-- Active Class -->
      <div class="admin-card" style="border-left:4px solid var(--green-500);">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <h3 style="margin:0;">Active Class</h3>
          <span class="badge badge-success badge-dot">Live</span>
        </div>
        <div style="font-size:18px;font-weight:700;color:var(--gray-900);margin-bottom:4px;">Data Structures & Algorithms</div>
        <div style="font-size:13px;color:var(--gray-500);margin-bottom:16px;">SCT 2301 &bull; 08:00–10:00 &bull; SCB Block, Room 204</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px;">
          <div style="text-align:center;padding:12px;background:var(--green-50);border-radius:var(--radius-md);">
            <div style="font-size:22px;font-weight:800;color:var(--green-600);">6</div>
            <div style="font-size:11px;color:var(--gray-500);">Present</div>
          </div>
          <div style="text-align:center;padding:12px;background:#fee2e2;border-radius:var(--radius-md);">
            <div style="font-size:22px;font-weight:800;color:#dc2626;">2</div>
            <div style="font-size:11px;color:var(--gray-500);">Absent</div>
          </div>
          <div style="text-align:center;padding:12px;background:#fef3c7;border-radius:var(--radius-md);">
            <div style="font-size:22px;font-weight:800;color:#d97706;">1</div>
            <div style="font-size:11px;color:var(--gray-500);">Late</div>
          </div>
        </div>
        <button class="btn btn-primary btn-block" onclick="loadScreen('classreport')">
          <i class="fas fa-list-ul"></i> View Full Attendance List
        </button>
      </div>

      <!-- GPS Zone Control -->
      <div class="admin-card">
        <h3>GPS Zone Control</h3>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <div>
            <div style="font-size:14px;font-weight:600;color:var(--gray-800);">Classroom GPS Zone</div>
            <div style="font-size:12px;color:var(--gray-500);">SCB Block, Room 204 &bull; Radius: 100m</div>
          </div>
          <label class="toggle">
            <input type="checkbox" checked/>
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <div>
            <div style="font-size:14px;font-weight:600;color:var(--gray-800);">Sign-in Window</div>
            <div style="font-size:12px;color:var(--gray-500);">08:00 – 08:30 AM (30 min)</div>
          </div>
          <label class="toggle">
            <input type="checkbox" checked/>
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-size:14px;font-weight:600;color:var(--gray-800);">Biometric Required</div>
            <div style="font-size:12px;color:var(--gray-500);">Fingerprint or Face ID</div>
          </div>
          <label class="toggle">
            <input type="checkbox" checked/>
            <span class="toggle-slider"></span>
          </label>
        </div>
      </div>

      <!-- Today's Classes -->
      <div class="admin-card">
        <h3>Today's Classes</h3>
        ${AppData.todayClasses.map(c => `
        <div class="list-item">
          <div class="list-icon green"><i class="fas fa-chalkboard"></i></div>
          <div class="list-content">
            <div class="list-title">${c.name}</div>
            <div class="list-subtitle">${c.time} &bull; ${c.room}</div>
          </div>
          <div class="list-meta">
            ${c.status === 'ongoing' ? '<span class="badge badge-success badge-dot">Live</span>' : '<span class="badge badge-gray">Soon</span>'}
          </div>
        </div>
        `).join('')}
      </div>

      <!-- Quick Actions -->
      <div class="admin-card">
        <h3>Quick Actions</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <button class="btn btn-secondary" style="font-size:13px;border-radius:var(--radius-md);">
            <i class="fas fa-file-export"></i> Export Report
          </button>
          <button class="btn btn-secondary" style="font-size:13px;border-radius:var(--radius-md);">
            <i class="fas fa-bell"></i> Send Alert
          </button>
          <button class="btn btn-secondary" style="font-size:13px;border-radius:var(--radius-md);">
            <i class="fas fa-user-plus"></i> Add Student
          </button>
          <button class="btn btn-secondary" style="font-size:13px;border-radius:var(--radius-md);">
            <i class="fas fa-cog"></i> Settings
          </button>
        </div>
      </div>

    </div>

    <div class="bottom-nav">
      <div class="bottom-nav-item active">
        <i class="fas fa-tachometer-alt"></i><span>Dashboard</span>
      </div>
      <div class="bottom-nav-item" onclick="loadScreen('classreport')">
        <i class="fas fa-users"></i><span>Students</span>
      </div>
      <div class="bottom-nav-center">
        <div class="nav-fab">
          <i class="fas fa-plus"></i>
        </div>
      </div>
      <div class="bottom-nav-item">
        <i class="fas fa-chart-line"></i><span>Analytics</span>
      </div>
      <div class="bottom-nav-item">
        <i class="fas fa-cog"></i><span>Settings</span>
      </div>
    </div>
  </div>`;
};

// ============================================
// CLASS REPORT SCREEN  — real-time via onSnapshot
// ============================================
Screens.classreport = function() {
  const cls  = AppData.todayClasses[0];
  const list = AppData.adminClassAttendance;
  const present = list.filter(s => s.status === 'present').length;
  const absent  = list.filter(s => s.status === 'absent').length;
  const late    = list.filter(s => s.status === 'late').length;
  return `
  <div class="screen animate-fade" style="background:var(--gray-50);display:flex;flex-direction:column;">
    <div class="status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">
        <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
      </div>
    </div>
    <div class="header-bar">
      <button class="header-back" onclick="loadScreen('admin')"><i class="fas fa-arrow-left"></i></button>
      <span class="header-title">Live Attendance</span>
      <button class="btn btn-sm btn-secondary" onclick="loadScreen('lecturermap')">
        <i class="fas fa-map-marked-alt"></i> Map
      </button>
    </div>

    <!-- Class Info -->
    <div style="background:white;padding:16px 20px;border-bottom:1px solid var(--gray-100);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
        <div style="font-size:17px;font-weight:700;color:var(--gray-900);">${cls.name}</div>
        <span class="badge badge-success badge-dot" id="live-badge">Live</span>
      </div>
      <div style="font-size:13px;color:var(--gray-500);margin-bottom:12px;">${cls.code} &bull; ${cls.time} &bull; ${cls.room}</div>
      <div style="display:flex;gap:10px;">
        <div id="stat-present" style="flex:1;text-align:center;padding:10px;background:var(--green-50);border-radius:var(--radius-md);">
          <div style="font-size:20px;font-weight:800;color:var(--green-600);">${present}</div>
          <div style="font-size:11px;color:var(--gray-500);">Present</div>
        </div>
        <div id="stat-absent" style="flex:1;text-align:center;padding:10px;background:#fee2e2;border-radius:var(--radius-md);">
          <div style="font-size:20px;font-weight:800;color:#dc2626;">${absent}</div>
          <div style="font-size:11px;color:var(--gray-500);">Absent</div>
        </div>
        <div id="stat-late" style="flex:1;text-align:center;padding:10px;background:#fef3c7;border-radius:var(--radius-md);">
          <div style="font-size:20px;font-weight:800;color:#d97706;">${late}</div>
          <div style="font-size:11px;color:var(--gray-500);">Late</div>
        </div>
        <div id="stat-rate" style="flex:1;text-align:center;padding:10px;background:var(--gray-100);border-radius:var(--radius-md);">
          <div style="font-size:20px;font-weight:800;color:var(--gray-700);">${Math.round((present/list.length)*100)}%</div>
          <div style="font-size:11px;color:var(--gray-500);">Rate</div>
        </div>
      </div>
    </div>

    <!-- Filter Chips -->
    <div style="padding:12px 20px;background:white;border-bottom:1px solid var(--gray-100);display:flex;gap:8px;overflow-x:auto;">
      <div class="chip active" data-filter="all">All (${list.length})</div>
      <div class="chip" data-filter="present">Present (${present})</div>
      <div class="chip" data-filter="absent">Absent (${absent})</div>
      <div class="chip" data-filter="late">Late (${late})</div>
    </div>

    <!-- Student List — updated live -->
    <div id="attendance-list" style="flex:1;overflow-y:auto;padding:12px 20px 20px;">
      ${_renderStudentList(list)}
    </div>
  </div>`;
};

// Helper: render student list rows
function _renderStudentList(list) {
  if (!list || list.length === 0) {
    return `<div style="text-align:center;padding:40px 0;color:var(--gray-400);">
      <i class="fas fa-users" style="font-size:32px;margin-bottom:12px;display:block;"></i>
      <p>No attendance records yet</p>
    </div>`;
  }
  return list.map((stu, i) => `
  <div class="student-row" data-status="${stu.status}" style="background:white;border-radius:var(--radius-lg);padding:14px 16px;margin-bottom:10px;box-shadow:var(--shadow-sm);border:1px solid var(--gray-100);display:flex;align-items:center;gap:12px;animation:slideUp 0.3s ease ${i*0.04}s backwards;">
    <div class="avatar-placeholder avatar-sm" style="font-size:13px;background:${stu.status === 'present' ? 'var(--grad-primary)' : stu.status === 'late' ? 'linear-gradient(135deg,#f59e0b,#fbbf24)' : 'linear-gradient(135deg,#ef4444,#f87171)'};">
      ${(stu.name || stu.id || '??').split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase()}
    </div>
    <div style="flex:1;min-width:0;">
      <div style="font-size:14px;font-weight:600;color:var(--gray-900);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${stu.name || stu.id}</div>
      <div style="font-size:12px;color:var(--gray-500);">${stu.id} ${stu.time ? '&bull; Signed at ' + stu.time : ''}</div>
    </div>
    <div style="text-align:right;flex-shrink:0;">
      ${stu.status === 'present' ? '<span class="badge badge-success badge-dot">Present</span>' :
        stu.status === 'late'    ? '<span class="badge badge-warning badge-dot">Late</span>' :
        '<span class="badge badge-danger badge-dot">Absent</span>'}
      ${stu.method ? `<div style="font-size:10px;color:var(--gray-400);margin-top:3px;">${stu.method}</div>` : ''}
    </div>
  </div>`).join('');
}

// ============================================
// LECTURER LIVE MAP SCREEN  — NEW
// Shows all students' real-time GPS positions
// ============================================
Screens.lecturermap = function() {
  const cls = AppData.todayClasses[0];
  return `
  <div class="screen animate-fade" style="display:flex;flex-direction:column;background:#f8fafc;">

    <!-- Top bar -->
    <div style="position:absolute;top:0;left:0;right:0;z-index:1000;pointer-events:none;">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 20px 0;">
        <span style="font-size:15px;font-weight:700;color:#111827;background:rgba(255,255,255,0.92);padding:4px 10px;border-radius:20px;backdrop-filter:blur(8px);box-shadow:0 2px 8px rgba(0,0,0,0.12);">9:41</span>
        <div style="display:flex;align-items:center;gap:5px;background:rgba(255,255,255,0.92);padding:4px 10px;border-radius:20px;backdrop-filter:blur(8px);box-shadow:0 2px 8px rgba(0,0,0,0.12);font-size:12px;color:#374151;">
          <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 16px;pointer-events:all;">
        <button onclick="loadScreen('classreport')" style="width:38px;height:38px;background:white;border:none;border-radius:50%;box-shadow:0 2px 10px rgba(0,0,0,0.15);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#374151;font-size:14px;">
          <i class="fas fa-arrow-left"></i>
        </button>
        <div style="background:white;border-radius:20px;padding:8px 16px;box-shadow:0 2px 10px rgba(0,0,0,0.15);font-size:14px;font-weight:700;color:#111827;">
          <i class="fas fa-satellite-dish" style="color:#2563eb;margin-right:6px;"></i>Live Student Map
        </div>
        <div id="lmap-count" style="background:#2563eb;color:white;border-radius:20px;padding:6px 14px;font-size:13px;font-weight:700;box-shadow:0 2px 10px rgba(37,99,235,0.4);">
          <i class="fas fa-users"></i> 0
        </div>
      </div>
    </div>

    <!-- Leaflet Map -->
    <div id="lecturer-map" style="flex:1;min-height:0;width:100%;z-index:1;"></div>

    <!-- Bottom panel -->
    <div style="background:white;border-radius:28px 28px 0 0;padding:16px 20px 24px;box-shadow:0 -8px 30px rgba(0,0,0,0.10);z-index:500;flex-shrink:0;">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
        <div style="width:44px;height:44px;background:#dbeafe;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;color:#2563eb;flex-shrink:0;">
          <i class="fas fa-chalkboard-teacher"></i>
        </div>
        <div style="flex:1;">
          <div style="font-size:15px;font-weight:700;color:#111827;">${cls.name}</div>
          <div style="font-size:12px;color:#6b7280;">${cls.code} &bull; ${cls.room}</div>
        </div>
        <span class="badge badge-success badge-dot">Live</span>
      </div>

      <!-- Live student chips -->
      <div style="margin-bottom:14px;">
        <div style="font-size:12px;font-weight:600;color:var(--gray-500);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px;">Students on map</div>
        <div id="lmap-student-chips" style="display:flex;flex-wrap:wrap;gap:6px;">
          <div style="font-size:12px;color:var(--gray-400);padding:6px 0;">
            <i class="fas fa-spinner fa-spin"></i> Waiting for student locations…
          </div>
        </div>
      </div>

      <!-- Legend -->
      <div style="display:flex;gap:16px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--gray-600);">
          <div style="width:12px;height:12px;border-radius:50%;background:#22c55e;"></div> Inside zone
        </div>
        <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--gray-600);">
          <div style="width:12px;height:12px;border-radius:50%;background:#ef4444;"></div> Outside zone
        </div>
        <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--gray-600);">
          <div style="width:12px;height:12px;border-radius:50%;background:#2563eb;"></div> Classroom
        </div>
      </div>
    </div>
  </div>`;
};

// ============================================
// PROFILE SCREEN
// ============================================
Screens.profile = function() {
  const s = AppData.student;
  return `
  <div class="screen profile-screen animate-fade">
    <div class="status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">
        <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
      </div>
    </div>
    <div class="profile-header">
      <div class="profile-avatar-wrapper">
        <div class="avatar-placeholder avatar-2xl" style="font-size:32px;">${s.initials}</div>
        <div class="profile-edit-btn"><i class="fas fa-camera"></i></div>
      </div>
      <div class="profile-name">${s.name}</div>
      <div class="profile-id">${s.id}</div>
      <div style="margin-top:10px;display:flex;gap:8px;justify-content:center;">
        <span class="badge badge-success">${s.program}</span>
        <span class="badge badge-info">Year ${s.year}</span>
        <span class="badge badge-gray">Sem ${s.semester}</span>
      </div>
    </div>

    <div class="screen-content profile-body">
      <!-- Stats -->
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px;">
        <div class="stat-card">
          <div class="stat-value" style="color:var(--green-600);">${s.attendanceRate}%</div>
          <div class="stat-label">Rate</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${s.attended}</div>
          <div class="stat-label">Present</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:#dc2626;">${s.absent}</div>
          <div class="stat-label">Absent</div>
        </div>
      </div>

      <!-- Personal Info -->
      <div class="profile-section">
        <h3>Personal Information</h3>
        ${[
          {icon:'fas fa-id-card',    label:'Student ID',  value: s.id},
          {icon:'fas fa-envelope',   label:'Email',       value: s.email},
          {icon:'fas fa-university', label:'Faculty',     value: s.faculty},
          {icon:'fas fa-building',   label:'Department',  value: s.department},
          {icon:'fas fa-book',       label:'Program',     value: s.program},
        ].map(item => `
        <div class="list-item">
          <div class="list-icon green"><i class="${item.icon}"></i></div>
          <div class="list-content">
            <div class="list-subtitle">${item.label}</div>
            <div class="list-title" style="font-size:14px;">${item.value}</div>
          </div>
        </div>
        `).join('')}
      </div>

      <!-- Security -->
      <div class="profile-section">
        <h3>Security & Authentication</h3>
        ${[
          {icon:'fas fa-fingerprint',label:'Fingerprint',value:'Registered',color:'green'},
          {icon:'fas fa-camera',label:'Face ID',value:'Registered',color:'green'},
          {icon:'fas fa-lock',label:'Password',value:'Last changed 30 days ago',color:'amber'},
          {icon:'fas fa-shield-alt',label:'2FA',value:'Enabled',color:'green'},
        ].map(item => `
        <div class="list-item">
          <div class="list-icon ${item.color}"><i class="${item.icon}"></i></div>
          <div class="list-content">
            <div class="list-title" style="font-size:14px;">${item.label}</div>
            <div class="list-subtitle">${item.value}</div>
          </div>
          <i class="fas fa-chevron-right" style="color:var(--gray-400);font-size:12px;"></i>
        </div>
        `).join('')}
      </div>

      <!-- Logout -->
      <button class="btn btn-danger btn-block" onclick="loadScreen('login')" style="margin-top:8px;">
        <i class="fas fa-sign-out-alt"></i> Sign Out
      </button>
    </div>

    <div class="bottom-nav">
      <div class="bottom-nav-item" onclick="loadScreen('dashboard')">
        <i class="fas fa-home"></i><span>Home</span>
      </div>
      <div class="bottom-nav-item" onclick="loadScreen('schedule')">
        <i class="fas fa-calendar-alt"></i><span>Schedule</span>
      </div>
      <div class="bottom-nav-center">
        <div class="nav-fab" onclick="loadScreen('gps')">
          <i class="fas fa-map-marker-alt"></i>
        </div>
      </div>
      <div class="bottom-nav-item" onclick="loadScreen('reports')">
        <i class="fas fa-chart-bar"></i><span>Reports</span>
      </div>
      <div class="bottom-nav-item active">
        <i class="fas fa-user"></i><span>Profile</span>
      </div>
    </div>
  </div>`;
};

// ============================================
// SETTINGS SCREEN
// ============================================
Screens.settings = function() {
  return `
  <div class="screen settings-screen animate-fade">
    <div class="status-bar">
      <span class="status-time">9:41</span>
      <div class="status-icons">
        <i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i>
      </div>
    </div>
    <div class="header-bar">
      <button class="header-back"><i class="fas fa-arrow-left"></i></button>
      <span class="header-title">Settings</span>
      <div style="width:36px;"></div>
    </div>

    <div class="screen-content settings-body">

      <div class="settings-group">
        <div class="settings-item">
          <div class="settings-item-icon" style="background:var(--green-100);color:var(--green-600);">
            <i class="fas fa-bell"></i>
          </div>
          <div class="settings-item-content">
            <div class="settings-item-title">Notifications</div>
            <div class="settings-item-subtitle">Class reminders, attendance alerts</div>
          </div>
          <label class="toggle">
            <input type="checkbox" checked/>
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div class="settings-item">
          <div class="settings-item-icon" style="background:#dbeafe;color:#2563eb;">
            <i class="fas fa-map-marker-alt"></i>
          </div>
          <div class="settings-item-content">
            <div class="settings-item-title">Location Services</div>
            <div class="settings-item-subtitle">Required for GPS attendance</div>
          </div>
          <label class="toggle">
            <input type="checkbox" checked/>
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div class="settings-item">
          <div class="settings-item-icon" style="background:#ede9fe;color:#7c3aed;">
            <i class="fas fa-fingerprint"></i>
          </div>
          <div class="settings-item-content">
            <div class="settings-item-title">Biometric Login</div>
            <div class="settings-item-subtitle">Fingerprint & Face ID</div>
          </div>
          <label class="toggle">
            <input type="checkbox" checked/>
            <span class="toggle-slider"></span>
          </label>
        </div>
      </div>

      <div class="settings-group">
        ${[
          {icon:'fas fa-palette',bg:'#fef3c7',color:'#d97706',title:'Appearance',sub:'Light mode'},
          {icon:'fas fa-language',bg:'#dcfce7',color:'#16a34a',title:'Language',sub:'English'},
          {icon:'fas fa-download',bg:'#dbeafe',color:'#2563eb',title:'Download Reports',sub:'PDF, Excel formats'},
          {icon:'fas fa-sync',bg:'#f3f4f6',color:'#6b7280',title:'Sync Data',sub:'Last synced: just now'},
        ].map(item => `
        <div class="settings-item">
          <div class="settings-item-icon" style="background:${item.bg};color:${item.color};">
            <i class="${item.icon}"></i>
          </div>
          <div class="settings-item-content">
            <div class="settings-item-title">${item.title}</div>
            <div class="settings-item-subtitle">${item.sub}</div>
          </div>
          <i class="fas fa-chevron-right settings-item-action"></i>
        </div>
        `).join('')}
      </div>

      <div class="settings-group">
        ${[
          {icon:'fas fa-question-circle',bg:'#f3f4f6',color:'#6b7280',title:'Help & Support',sub:'FAQs, contact admin'},
          {icon:'fas fa-info-circle',bg:'#f3f4f6',color:'#6b7280',title:'About AttendEase',sub:'Version 2.1.0'},
          {icon:'fas fa-shield-alt',bg:'#f3f4f6',color:'#6b7280',title:'Privacy Policy',sub:''},
        ].map(item => `
        <div class="settings-item">
          <div class="settings-item-icon" style="background:${item.bg};color:${item.color};">
            <i class="${item.icon}"></i>
          </div>
          <div class="settings-item-content">
            <div class="settings-item-title">${item.title}</div>
            ${item.sub ? `<div class="settings-item-subtitle">${item.sub}</div>` : ''}
          </div>
          <i class="fas fa-chevron-right settings-item-action"></i>
        </div>
        `).join('')}
      </div>

      <!-- Firebase Info -->
      <div style="background:var(--gray-50);border:1px solid var(--gray-200);border-radius:var(--radius-lg);padding:16px;margin-bottom:16px;">
        <div style="font-size:12px;font-weight:700;color:var(--gray-700);margin-bottom:10px;text-transform:uppercase;letter-spacing:0.5px;">
          <i class="fas fa-database" style="color:var(--green-600);"></i> Firebase Backend
        </div>
        ${Object.entries(AppData.firebaseCollections).map(([key, path]) => `
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--gray-200);">
          <span style="font-size:12px;color:var(--gray-600);font-weight:500;">${key}</span>
          <span style="font-size:11px;color:var(--gray-400);font-family:monospace;">${path}</span>
        </div>
        `).join('')}
      </div>

    </div>
  </div>`;
};



