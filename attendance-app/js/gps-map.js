/* ============================================
   ATTENDEASE – GPS MAP CONTROLLER
   Library : Leaflet.js (OpenStreetMap tiles)
   Geofence: 100 metres
   Falls back gracefully if Leaflet not loaded.
   ============================================ */

const GpsMap = (() => {

  // ---- Constants ----
  const GEOFENCE_RADIUS = 100;          // metres
  const WATCH_INTERVAL  = 5000;         // re-check every 5 s
  const LOCATE_TIMEOUT  = 15000;        // give up after 15 s

  // ---- State ----
  let map            = null;
  let watchId        = null;
  let studentMarker  = null;
  let classMarker    = null;
  let geofenceCircle = null;
  let accuracyCircle = null;
  let currentClass   = null;
  let isInside       = false;
  let _lastLat       = null;
  let _lastLng       = null;
  let _lastDistance  = null;

  // ---- Custom marker icons (lazy — created only when L is available) ----
  function _classroomIcon() {
    return L.divIcon({
      className: '',
      html: `<div style="background:linear-gradient(135deg,#15803d,#22c55e);width:44px;height:44px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid white;box-shadow:0 4px 15px rgba(22,163,74,0.5);display:flex;align-items:center;justify-content:center;">
        <i class="fas fa-building" style="transform:rotate(45deg);color:white;font-size:16px;"></i>
      </div>`,
      iconSize:   [44, 44],
      iconAnchor: [22, 44],
      popupAnchor:[0, -48],
    });
  }

  function _studentIcon() {
    return L.divIcon({
      className: '',
      html: `<div style="position:relative;">
        <div style="width:48px;height:48px;background:linear-gradient(135deg,#1d4ed8,#3b82f6);border-radius:50%;border:4px solid white;box-shadow:0 4px 20px rgba(37,99,235,0.5);display:flex;align-items:center;justify-content:center;">
          <i class="fas fa-user-graduate" style="color:white;font-size:18px;"></i>
        </div>
        <div style="position:absolute;bottom:-2px;right:-2px;width:16px;height:16px;background:#4ade80;border-radius:50%;border:2px solid white;animation:pulse 2s ease infinite;"></div>
      </div>`,
      iconSize:   [48, 48],
      iconAnchor: [24, 24],
      popupAnchor:[0, -28],
    });
  }

  // ---- Haversine distance (metres) ----
  function haversine(lat1, lng1, lat2, lng2) {
    const R    = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a    = Math.sin(dLat / 2) ** 2 +
                 Math.cos(lat1 * Math.PI / 180) *
                 Math.cos(lat2 * Math.PI / 180) *
                 Math.sin(dLng / 2) ** 2;
    return Math.round(6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  // ---- Update UI based on distance ----
  function updateUI(distance, accuracy, inside) {
    isInside = inside;

    const badge     = document.getElementById('gps-distance-badge');
    const badgeText = document.getElementById('gps-distance-text');
    const checkLbl  = document.getElementById('gps-check-label');
    const checkSub  = document.getElementById('gps-check-sub');
    const checkIcon = document.getElementById('gps-check-icon');
    const signBtn   = document.getElementById('gps-sign-btn');

    if (!badge) return; // screen was navigated away

    if (inside) {
      // ---- INSIDE geofence ----
      badge.style.background     = '#f0fdf4';
      badge.style.border         = '1.5px solid #bbf7d0';
      badgeText.style.color      = '#15803d';
      badgeText.innerHTML        = `<i class="fas fa-check-circle" style="color:#22c55e;"></i> ${distance}m away &bull; Inside zone ✓`;

      checkLbl.textContent       = 'Location Verified ✓';
      checkLbl.style.color       = '#15803d';
      checkSub.textContent       = `${distance}m from classroom · Accuracy ±${Math.round(accuracy)}m`;
      checkIcon.innerHTML        = '<i class="fas fa-check-circle" style="color:#22c55e;font-size:18px;"></i>';

      signBtn.disabled           = false;
      signBtn.style.opacity      = '1';
      signBtn.style.cursor       = 'pointer';
      signBtn.innerHTML          = '<i class="fas fa-fingerprint"></i> Sign Attendance';

      // Green geofence ring
      if (geofenceCircle) {
        geofenceCircle.setStyle({ color: '#22c55e', fillColor: '#22c55e', fillOpacity: 0.08, weight: 2.5 });
      }

    } else {
      // ---- OUTSIDE geofence ----
      badge.style.background     = '#fff7ed';
      badge.style.border         = '1.5px solid #fed7aa';
      badgeText.style.color      = '#c2410c';
      badgeText.innerHTML        = `<i class="fas fa-exclamation-circle" style="color:#f97316;"></i> ${distance}m away &bull; ${distance - GEOFENCE_RADIUS}m outside zone`;

      checkLbl.textContent       = 'Outside Classroom Zone';
      checkLbl.style.color       = '#dc2626';
      checkSub.textContent       = `Move ${distance - GEOFENCE_RADIUS}m closer · Need to be within 100m`;
      checkIcon.innerHTML        = '<i class="fas fa-times-circle" style="color:#ef4444;font-size:18px;"></i>';

      signBtn.disabled           = true;
      signBtn.style.opacity      = '0.5';
      signBtn.style.cursor       = 'not-allowed';
      signBtn.innerHTML          = `<i class="fas fa-map-marker-alt"></i> ${distance}m away — Move closer`;

      // Red geofence ring
      if (geofenceCircle) {
        geofenceCircle.setStyle({ color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.06, weight: 2 });
      }
    }
  }

  // ---- Handle a new GPS position ----
  function onPosition(pos) {
    const { latitude: sLat, longitude: sLng, accuracy } = pos.coords;
    const { gpsLat: cLat, gpsLng: cLng } = currentClass;

    const distance = haversine(sLat, sLng, cLat, cLng);
    const inside   = distance <= GEOFENCE_RADIUS;

    // Move / create student marker
    if (studentMarker) {
      studentMarker.setLatLng([sLat, sLng]);
    } else {
      studentMarker = L.marker([sLat, sLng], { icon: _studentIcon(), zIndexOffset: 1000 })
        .addTo(map)
        .bindPopup(`<b>Your Location</b><br>Accuracy: ±${Math.round(accuracy)}m`);
    }

    // Accuracy circle
    if (accuracyCircle) {
      accuracyCircle.setLatLng([sLat, sLng]).setRadius(accuracy);
    } else {
      accuracyCircle = L.circle([sLat, sLng], {
        radius:      accuracy,
        color:       '#3b82f6',
        fillColor:   '#3b82f6',
        fillOpacity: 0.08,
        weight:      1,
        dashArray:   '4 4',
      }).addTo(map);
    }

    // Fit both markers in view on first fix
    if (!accuracyCircle._firstFit) {
      accuracyCircle._firstFit = true;
      const bounds = L.latLngBounds([[sLat, sLng], [cLat, cLng]]);
      map.fitBounds(bounds.pad(0.35));
    }

    updateUI(distance, accuracy, inside);
    _lastLat      = sLat;
    _lastLng      = sLng;
    _lastDistance = distance;
  }

  function onError(err) {
    const badge     = document.getElementById('gps-distance-badge');
    const badgeText = document.getElementById('gps-distance-text');
    const signBtn   = document.getElementById('gps-sign-btn');
    if (!badge) return;

    badgeText.innerHTML   = `<i class="fas fa-exclamation-triangle" style="color:#f59e0b;"></i> GPS unavailable`;
    badge.style.background = '#fffbeb';
    badge.style.border     = '1.5px solid #fde68a';

    if (signBtn) {
      signBtn.disabled  = true;
      signBtn.innerHTML = '<i class="fas fa-map-marker-alt"></i> GPS unavailable';
    }

    console.warn('Geolocation error:', err.message);
  }

  // ---- Public: initialise map after screen renders ----
  function init(classData) {
    // If Leaflet didn't load, show a simple fallback
    if (typeof L === 'undefined') {
      console.warn('Leaflet not loaded – showing GPS fallback UI');
      _showFallback(classData);
      return;
    }
    currentClass = classData;
    const tryInit = setInterval(() => {
      const el = document.getElementById('attendance-map');
      if (!el) return;
      clearInterval(tryInit);
      _buildMap();
    }, 80);
  }

  function _showFallback(classData) {
    const mapEl = document.getElementById('attendance-map');
    if (!mapEl) return;
    mapEl.style.background = 'linear-gradient(135deg,#f0fdf4,#dcfce7)';
    mapEl.style.display    = 'flex';
    mapEl.style.alignItems = 'center';
    mapEl.style.justifyContent = 'center';
    mapEl.style.flexDirection  = 'column';
    mapEl.style.gap = '12px';
    mapEl.innerHTML = `
      <div style="font-size:48px;">📍</div>
      <div style="font-size:14px;font-weight:600;color:#15803d;text-align:center;padding:0 20px;">
        Map requires internet connection.<br>GPS verification still works.
      </div>`;
    // Still try GPS even without map
    currentClass = classData;
    _startGpsWatch();
  }

  function _buildMap() {
    const { gpsLat, gpsLng, name, room } = currentClass;

    // ---- Create map ----
    map = L.map('attendance-map', {
      center:          [gpsLat, gpsLng],
      zoom:            17,
      zoomControl:     false,
      attributionControl: true,
    });

    // ---- Tile layer — OpenStreetMap ----
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom:     19,
    }).addTo(map);

    // ---- Zoom control (bottom-right) ----
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // ---- Geofence circle — 100 m ----
    geofenceCircle = L.circle([gpsLat, gpsLng], {
      radius:      GEOFENCE_RADIUS,
      color:       '#9ca3af',
      fillColor:   '#9ca3af',
      fillOpacity: 0.07,
      weight:      2,
      dashArray:   '6 4',
    }).addTo(map);

    // Geofence label
    const geofenceLabel = L.divIcon({
      className: '',
      html: `<div style="
        background:rgba(22,163,74,0.85);color:white;
        font-size:11px;font-weight:700;
        padding:3px 9px;border-radius:12px;
        white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.2);
        backdrop-filter:blur(4px);
      ">Geofence · 100m</div>`,
      iconAnchor: [45, 0],
    });
    L.marker([gpsLat + 0.0009, gpsLng], { icon: geofenceLabel, interactive: false }).addTo(map);

    // ---- Classroom marker ----
    classMarker = L.marker([gpsLat, gpsLng], { icon: _classroomIcon() })
      .addTo(map)
      .bindPopup(`
        <div style="font-family:Inter,sans-serif;min-width:160px;">
          <div style="font-weight:700;font-size:14px;color:#111827;margin-bottom:4px;">
            <i class="fas fa-building" style="color:#16a34a;"></i> ${room}
          </div>
          <div style="font-size:12px;color:#6b7280;">${name}</div>
          <div style="font-size:11px;color:#9ca3af;margin-top:4px;">
            Geofence: ${GEOFENCE_RADIUS}m radius
          </div>
        </div>
      `, { maxWidth: 220 })
      .openPopup();

    // ---- Re-centre button ----
    const locateBtn = document.getElementById('gps-locate-btn');
    if (locateBtn) {
      locateBtn.addEventListener('click', () => {
        if (studentMarker) {
          map.setView(studentMarker.getLatLng(), 17, { animate: true });
        } else {
          map.setView([gpsLat, gpsLng], 17, { animate: true });
        }
      });
    }

    // ---- Sign button ----
    const signBtn = document.getElementById('gps-sign-btn');
    if (signBtn) {
      signBtn.addEventListener('click', () => _handleSign());
    }

    // ---- Start watching position ----
    _startGpsWatch();
  }

  function _handleSign() {
    if (!isInside) return;
    const signBtn = document.getElementById('gps-sign-btn');
    if (signBtn) {
      signBtn.disabled  = true;
      signBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying…';
    }
    const today = new Date().toISOString().split('T')[0];
    FirebaseService.signAttendance({
      classId:     currentClass.id,
      studentId:   AppData.student.id,
      studentName: AppData.student.name,
      date:        today,
      gpsLat:      _lastLat,
      gpsLng:      _lastLng,
      distance:    _lastDistance,
      method:      'GPS+Biometric',
    }).then(() => {
      // Stop broadcasting — attendance signed
      if (typeof RealTime !== 'undefined') {
        RealTime.stopLocationBroadcast(AppData.student.id);
      }
      setTimeout(() => loadScreen('success'), 600);
    }).catch(err => {
      console.warn('signAttendance error:', err.message);
      setTimeout(() => loadScreen('success'), 600);
    });
  }

  function _startGpsWatch() {
    // Wire sign button (fallback path)
    const signBtn = document.getElementById('gps-sign-btn');
    if (signBtn && !signBtn._wired) {
      signBtn._wired = true;
      signBtn.addEventListener('click', () => _handleSign());
    }

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(onPosition, onError, {
        enableHighAccuracy: true, timeout: 15000, maximumAge: 0,
      });
      watchId = navigator.geolocation.watchPosition(onPosition, onError, {
        enableHighAccuracy: true, timeout: 15000, maximumAge: 5000,
      });
    } else {
      onError({ message: 'Geolocation not supported' });
    }
  }

  // ---- Public: clean up when leaving screen ----
  function destroy() {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
      watchId = null;
    }
    if (map) {
      map.remove();
      map = null;
    }
    studentMarker  = null;
    classMarker    = null;
    geofenceCircle = null;
    accuracyCircle = null;
    isInside       = false;
    _lastLat       = null;
    _lastLng       = null;
    _lastDistance  = null;
  }

  return { init, destroy };
})();


/* ============================================
   LECTURER LIVE MAP CONTROLLER
   Shows all students' real-time GPS positions
   on a Leaflet map for the lecturer.
   ============================================ */

const LecturerMap = (() => {

  let map             = null;
  let classMarker     = null;
  let geofenceCircle  = null;
  let studentMarkers  = {};   // { studentId: L.marker }
  let currentClass    = null;
  let _rtUnsubscribe  = null;

  const GEOFENCE_RADIUS = 100;

  // Haversine (reuse same formula)
  function haversine(lat1, lng1, lat2, lng2) {
    const R    = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a    = Math.sin(dLat/2)**2 +
                 Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*
                 Math.sin(dLng/2)**2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
  }

  function _makeStudentIcon(initials, inside) {
    const bg = inside
      ? 'linear-gradient(135deg,#15803d,#22c55e)'
      : 'linear-gradient(135deg,#dc2626,#ef4444)';
    return L.divIcon({
      className: '',
      html: `
        <div style="position:relative;">
          <div style="
            width:40px;height:40px;
            background:${bg};
            border-radius:50%;
            border:3px solid white;
            box-shadow:0 3px 12px rgba(0,0,0,0.3);
            display:flex;align-items:center;justify-content:center;
            font-size:13px;font-weight:700;color:white;
          ">${initials}</div>
          <div style="
            position:absolute;bottom:-2px;right:-2px;
            width:13px;height:13px;
            background:${inside ? '#4ade80' : '#fca5a5'};
            border-radius:50%;border:2px solid white;
            animation:pulse 2s ease infinite;
          "></div>
        </div>`,
      iconSize:   [40, 40],
      iconAnchor: [20, 20],
      popupAnchor:[0, -24],
    });
  }

  function init(classData) {
    if (typeof L === 'undefined') {
      _showFallback();
      return;
    }
    currentClass = classData;
    const tryInit = setInterval(() => {
      const el = document.getElementById('lecturer-map');
      if (!el) return;
      clearInterval(tryInit);
      _buildMap();
    }, 80);
  }

  function _showFallback() {
    const el = document.getElementById('lecturer-map');
    if (!el) return;
    el.style.cssText = 'background:linear-gradient(135deg,#eff6ff,#dbeafe);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;';
    el.innerHTML = `<div style="font-size:48px;">🗺️</div>
      <div style="font-size:14px;font-weight:600;color:#1d4ed8;text-align:center;padding:0 20px;">
        Map requires internet connection
      </div>`;
  }

  function _buildMap() {
    const { gpsLat, gpsLng, name, room } = currentClass;

    map = L.map('lecturer-map', {
      center:      [gpsLat, gpsLng],
      zoom:        17,
      zoomControl: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Geofence circle
    geofenceCircle = L.circle([gpsLat, gpsLng], {
      radius:      GEOFENCE_RADIUS,
      color:       '#2563eb',
      fillColor:   '#2563eb',
      fillOpacity: 0.06,
      weight:      2.5,
      dashArray:   '6 4',
    }).addTo(map);

    // Geofence label
    L.marker([gpsLat + 0.0009, gpsLng], {
      icon: L.divIcon({
        className: '',
        html: `<div style="background:rgba(37,99,235,0.85);color:white;font-size:11px;font-weight:700;padding:3px 9px;border-radius:12px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.2);">Classroom Zone · 100m</div>`,
        iconAnchor: [55, 0],
      }),
      interactive: false,
    }).addTo(map);

    // Classroom marker
    classMarker = L.marker([gpsLat, gpsLng], {
      icon: L.divIcon({
        className: '',
        html: `<div style="background:linear-gradient(135deg,#1d4ed8,#3b82f6);width:44px;height:44px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid white;box-shadow:0 4px 15px rgba(37,99,235,0.5);display:flex;align-items:center;justify-content:center;">
          <i class="fas fa-building" style="transform:rotate(45deg);color:white;font-size:16px;"></i>
        </div>`,
        iconSize:   [44, 44],
        iconAnchor: [22, 44],
        popupAnchor:[0, -48],
      }),
    }).addTo(map)
      .bindPopup(`<b>${room}</b><br>${name}<br><small>Geofence: 100m</small>`)
      .openPopup();

    // Start listening for live student locations
    _startListening();
  }

  function _startListening() {
    if (typeof RealTime === 'undefined') return;
    const classId = currentClass.id;

    _rtUnsubscribe = null;
    RealTime.listenLiveLocations(classId, locations => {
      _updateStudentMarkers(locations);
    });
  }

  function _updateStudentMarkers(locations) {
    if (!map) return;
    const { gpsLat: cLat, gpsLng: cLng } = currentClass;

    // Update count badge
    const countEl = document.getElementById('lmap-count');
    if (countEl) countEl.innerHTML = `<i class="fas fa-users"></i> ${locations.length}`;

    // Update chips
    const chipsEl = document.getElementById('lmap-student-chips');
    if (chipsEl) {
      if (locations.length === 0) {
        chipsEl.innerHTML = `<div style="font-size:12px;color:var(--gray-400);padding:6px 0;"><i class="fas fa-spinner fa-spin"></i> Waiting for student locations…</div>`;
      } else {
        chipsEl.innerHTML = locations.map(loc => {
          const dist = haversine(loc.lat, loc.lng, cLat, cLng);
          const inside = dist <= GEOFENCE_RADIUS;
          return `<div style="display:flex;align-items:center;gap:5px;background:${inside ? 'var(--green-50)' : '#fee2e2'};border:1px solid ${inside ? 'var(--green-200)' : '#fecaca'};border-radius:20px;padding:4px 10px;font-size:12px;font-weight:600;color:${inside ? 'var(--green-700)' : '#dc2626'};">
            <div style="width:8px;height:8px;border-radius:50%;background:${inside ? '#22c55e' : '#ef4444'};"></div>
            ${loc.initials || '??'} · ${dist}m
          </div>`;
        }).join('');
      }
    }

    // Add/update markers
    const seen = new Set();
    locations.forEach(loc => {
      const dist   = haversine(loc.lat, loc.lng, cLat, cLng);
      const inside = dist <= GEOFENCE_RADIUS;
      const sid    = loc.studentId;
      seen.add(sid);

      if (studentMarkers[sid]) {
        studentMarkers[sid].setLatLng([loc.lat, loc.lng]);
        studentMarkers[sid].setIcon(_makeStudentIcon(loc.initials || '??', inside));
        studentMarkers[sid].getPopup().setContent(
          `<b>${loc.name || sid}</b><br>${dist}m from classroom<br>
           <span style="color:${inside ? '#15803d' : '#dc2626'};font-weight:600;">
             ${inside ? '✓ Inside zone' : '✗ Outside zone'}
           </span><br>
           <small>Accuracy: ±${Math.round(loc.accuracy || 0)}m</small>`
        );
      } else {
        studentMarkers[sid] = L.marker([loc.lat, loc.lng], {
          icon: _makeStudentIcon(loc.initials || '??', inside),
          zIndexOffset: 500,
        }).addTo(map)
          .bindPopup(
            `<b>${loc.name || sid}</b><br>${dist}m from classroom<br>
             <span style="color:${inside ? '#15803d' : '#dc2626'};font-weight:600;">
               ${inside ? '✓ Inside zone' : '✗ Outside zone'}
             </span><br>
             <small>Accuracy: ±${Math.round(loc.accuracy || 0)}m</small>`
          );
      }
    });

    // Remove stale markers
    Object.keys(studentMarkers).forEach(sid => {
      if (!seen.has(sid)) {
        map.removeLayer(studentMarkers[sid]);
        delete studentMarkers[sid];
      }
    });
  }

  function destroy() {
    if (map) { map.remove(); map = null; }
    studentMarkers  = {};
    classMarker     = null;
    geofenceCircle  = null;
    currentClass    = null;
    if (typeof RealTime !== 'undefined') RealTime.stopAll();
  }

  return { init, destroy };
})();

