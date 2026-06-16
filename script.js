/* EV Charging Station Website - Script.js */

// Station Data with unique login credentials
// Each station includes: name, city, lat, lng (plus address, mapLink, etc. for UI)
const evStationImage = "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=400&fit=crop";

const stations = [
    { city: "Kakinada", name: "GreenCharge Park EV", address: "Beach Road, Kakinada - 533001", ports: 4, type: "Fast Charging", parking: "Available", cost: 70, image: evStationImage, lat: 16.9891, lng: 82.2475, mapLink: "https://www.google.com/maps?q=16.9891,82.2475", username: "greenkakinada", password: "1234" },
    { city: "Kakinada", name: "EcoDrive Charging Hub", address: "MG Road, Kakinada - 533001", ports: 6, type: "Fast Charging", parking: "Available", cost: 90, image: evStationImage, lat: 16.9951, lng: 82.2375, mapLink: "https://www.google.com/maps?q=16.9951,82.2375", username: "ecodrivekakinada", password: "1234" },
    { city: "Kakinada", name: "GreenPark Charging Station", address: "Coromandel Road, Kakinada - 533003", ports: 3, type: "Standard Charging", parking: "Limited", cost: 50, image: evStationImage, lat: 16.9791, lng: 82.2575, mapLink: "https://www.google.com/maps?q=16.9791,82.2575", username: "greenparkkakinada", password: "1234" },
    { city: "Samarlakota", name: "Samarlakota Green EV", address: "Railway Station Road, Samarlakota - 533006", ports: 4, type: "Fast Charging", parking: "Available", cost: 80, image: evStationImage, lat: 17.0489, lng: 82.0826, mapLink: "https://www.google.com/maps?q=17.0489,82.0826", username: "greensamarlakota", password: "1234" },
    { city: "Samarlakota", name: "EcoCharge Samarlakota", address: "Main Road, Samarlakota - 533006", ports: 2, type: "Standard Charging", parking: "Available", cost: 50, image: evStationImage, lat: 17.0539, lng: 82.0776, mapLink: "https://www.google.com/maps?q=17.0539,82.0776", username: "ecochargesamarlakota", password: "1234" },
    { city: "Rajamandry", name: "Rajahmundry EV Park", address: "Godavari Bund, Rajahmundry - 533101", ports: 5, type: "Fast Charging", parking: "Available", cost: 90, image: evStationImage, lat: 16.9883, lng: 81.7282, mapLink: "https://www.google.com/maps?q=16.9883,81.7282", username: "evparkrajamandry", password: "1234" },
    { city: "Rajamandry", name: "GreenEnergy Rajahmundry", address: "RTC Complex Road, Rajahmundry - 533101", ports: 3, type: "Standard Charging", parking: "Limited", cost: 55, image: evStationImage, lat: 16.9983, lng: 81.7182, mapLink: "https://www.google.com/maps?q=16.9983,81.7182", username: "greenenergyrajamandry", password: "1234" },
    { city: "Draksharamam", name: "Draksharamam EV Center", address: "Temple Road, Draksharamam - 533262", ports: 4, type: "Fast Charging", parking: "Available", cost: 75, image: evStationImage, lat: 16.4562, lng: 81.4361, mapLink: "https://www.google.com/maps?q=16.4562,81.4361", username: "evcenterdraksharamam", password: "1234" },
    { city: "Draksharamam", name: "EcoCharge Draksharamam", address: "Bus Stand Road, Draksharamam - 533262", ports: 2, type: "Standard Charging", parking: "Available", cost: 45, image: evStationImage, lat: 16.4612, lng: 81.4311, mapLink: "https://www.google.com/maps?q=16.4612,81.4311", username: "ecochargedraksharamam", password: "1234" },
    { city: "Yanam", name: "Yanam Green EV Hub", address: "Fort Road, Yanam - 533464", ports: 3, type: "Fast Charging", parking: "Available", cost: 65, image: evStationImage, lat: 16.7339, lng: 82.3131, mapLink: "https://www.google.com/maps?q=16.7339,82.3131", username: "greenhubyanam", password: "1234" },
    { city: "Yanam", name: "EcoDrive Yanam Station", address: "Market Road, Yanam - 533464", ports: 2, type: "Standard Charging", parking: "Limited", cost: 45, image: evStationImage, lat: 16.7389, lng: 82.3181, mapLink: "https://www.google.com/maps?q=16.7389,82.3181", username: "ecodriveyanam", password: "1234" },
    { city: "Pedhapuram", name: "Pedhapuram EV Center", address: "Main Road, Pedhapuram - 533450", ports: 4, type: "Fast Charging", parking: "Available", cost: 70, image: evStationImage, lat: 17.1694, lng: 82.2583, mapLink: "https://www.google.com/maps?q=17.1694,82.2583", username: "evcenterpedhapuram", password: "1234" },
    { city: "Pedhapuram", name: "GreenCharge Pedhapuram", address: "Temple Street, Pedhapuram - 533450", ports: 3, type: "Standard Charging", parking: "Available", cost: 50, image: evStationImage, lat: 17.1744, lng: 82.2533, mapLink: "https://www.google.com/maps?q=17.1744,82.2533", username: "greenchargepedhapuram", password: "1234" },
    { city: "Ramachandrapuram", name: "Ramachandrapuram Eco EV Hub", address: "Main Road, Ramachandrapuram - 533255", ports: 4, type: "Fast Charging", parking: "Available", cost: 72, image: evStationImage, lat: 16.8367, lng: 81.8314, mapLink: "https://www.google.com/maps?q=16.8367,81.8314", username: "ecoevramachandrapuram", password: "1234" },
    { city: "Ramachandrapuram", name: "GreenPark Ramachandrapuram", address: "Bus Stand Road, Ramachandrapuram - 533255", ports: 3, type: "Standard Charging", parking: "Limited", cost: 52, image: evStationImage, lat: 16.8420, lng: 81.8260, mapLink: "https://www.google.com/maps?q=16.8420,81.8260", username: "greenparkramachandrapuram", password: "1234" },

    // --- Amaravathi ---
    { city: "Amaravathi", name: "Ather Grid Charging Station", address: "Benz Circle Road, Near Vijayawada-Amaravathi Highway, Andhra Pradesh", ports: 2, type: "Fast Charging", parking: "Available", cost: 60, image: evStationImage, lat: 16.506174, lng: 80.648015, mapLink: "https://www.google.com/maps?q=16.506174,80.648015", username: "ather_amv", password: "1234" },
    { city: "Amaravathi", name: "ChargeZone EV Station", address: "NH16 Highway, Near Amaravathi Entrance, Andhra Pradesh 522020", ports: 4, type: "Fast Charging", parking: "Available", cost: 70, image: evStationImage, lat: 16.541002, lng: 80.495678, mapLink: "https://www.google.com/maps?q=16.541002,80.495678", username: "chargezone_ap", password: "1234" },
    { city: "Amaravathi", name: "APSPDCL EV Charging Station", address: "APSPDCL Office, Tadepalli, Amaravathi, Andhra Pradesh 522501", ports: 2, type: "Fast Charging", parking: "Available", cost: 55, image: evStationImage, lat: 16.483412, lng: 80.600182, mapLink: "https://www.google.com/maps?q=16.483412,80.600182", username: "apspdcl_ev", password: "1234" },
    { city: "Amaravathi", name: "Tata Power EV Charging Station", address: "Velagapudi, Near Amaravati Secretariat, Andhra Pradesh", ports: 3, type: "Fast Charging", parking: "Available", cost: 65, image: evStationImage, lat: 16.515099, lng: 80.516543, mapLink: "https://www.google.com/maps?q=16.515099,80.516543", username: "tata_amaravathi", password: "1234" },

    // --- Visakhapatnam ---
    { city: "Visakhapatnam", name: "Vizag Beach EV Station", address: "RK Beach Road, Visakhapatnam - 530002", ports: 5, type: "Fast Charging", parking: "Available", cost: 80, image: evStationImage, lat: 17.7108, lng: 83.3237, mapLink: "https://www.google.com/maps?q=17.7108,83.3237", username: "vizag_ev", password: "1234" },
    { city: "Visakhapatnam", name: "Statiq EV Charging Station", address: "Hitech City Area, Visakhapatnam - 530040", ports: 4, type: "Fast Charging", parking: "Available", cost: 75, image: evStationImage, lat: 17.6868, lng: 83.2185, mapLink: "https://www.google.com/maps?q=17.6868,83.2185", username: "statiq_vizag", password: "1234" },
    { city: "Visakhapatnam", name: "Zeon Charging Station", address: "The Park Hotel, Beach Road, Visakhapatnam - 530023", ports: 3, type: "Fast Charging", parking: "Available", cost: 80, image: evStationImage, lat: 17.7170, lng: 83.3314, mapLink: "https://www.google.com/maps?q=17.7170,83.3314", username: "zeon_vizag", password: "1234" },

    // --- Tirupati ---
    { city: "Tirupati", name: "Tirumala EV Charging Hub", address: "Alipiri Road, Tirupati - 517501", ports: 4, type: "Fast Charging", parking: "Available", cost: 75, image: evStationImage, lat: 13.6288, lng: 79.4192, mapLink: "https://www.google.com/maps?q=13.6288,79.4192", username: "tirupati_ev", password: "1234" },
    { city: "Tirupati", name: "IOCL EV Charging Station", address: "IOCL Fuel Station, Tirupati - 517501", ports: 2, type: "Slow Charging", parking: "Available", cost: 60, image: evStationImage, lat: 13.6355, lng: 79.4202, mapLink: "https://www.google.com/maps?q=13.6355,79.4202", username: "iocl_tpt", password: "1234" },

    // --- Vijayawada ---
    { city: "Vijayawada", name: "Tata Power Charging Station", address: "Gudavalli Junction, Vijayawada - 521104", ports: 4, type: "Fast Charging", parking: "Available", cost: 75, image: evStationImage, lat: 16.5412, lng: 80.5940, mapLink: "https://www.google.com/maps?q=16.5412,80.5940", username: "tata_vja", password: "1234" },
    { city: "Vijayawada", name: "Ather Grid Charging Station", address: "Kalyanam Ramarao Street, Vijayawada - 520010", ports: 2, type: "AC Charging", parking: "Available", cost: 65, image: evStationImage, lat: 16.5065, lng: 80.6480, mapLink: "https://www.google.com/maps?q=16.5065,80.6480", username: "ather_vja", password: "1234" },

    // --- Rajahmundry ---
    { city: "Rajahmundry", name: "GSK Power Pulse EV Station", address: "Near Godavari Bridge, Rajahmundry - 533101", ports: 3, type: "Fast Charging", parking: "Available", cost: 70, image: evStationImage, lat: 17.0005, lng: 81.8040, mapLink: "https://www.google.com/maps?q=17.0005,81.8040", username: "gsk_rjy", password: "1234" },

    // --- Kakinada (new entries) ---
    { city: "Kakinada", name: "IOCL EV Charging Station", address: "Main Road, Kakinada - 533001", ports: 3, type: "Fast Charging", parking: "Available", cost: 75, image: evStationImage, lat: 16.9891, lng: 82.2475, mapLink: "https://www.google.com/maps?q=16.9891,82.2475", username: "iocl_kakinada", password: "1234" }
];

// ── Registration Helpers ─────────────────────────────────────────
// Returns stations registered by users (stored in localStorage)
function getRegisteredStations() {
    try {
        var raw = localStorage.getItem('evStations');
        if (!raw) { return []; }
        var arr = JSON.parse(raw);
        return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
}

// Merges hardcoded station list with localStorage-registered stations
function getAllStations() {
    return stations.concat(getRegisteredStations());
}
// ─────────────────────────────────────────────────────────────────

let currentStation = null;
let allBookings = [];
let loggedInStation = null;

document.addEventListener('DOMContentLoaded', function () {
    if (document.querySelector('.cities-grid')) { initHomePage(); }
    if (document.querySelector('.login-container')) { initLoginPage(); }
    if (document.querySelector('.dashboard-page')) { initDashboardPage(); }
});

// Home Page
function initHomePage() {
    renderCities();
    renderStations(getAllStations());
    setupEventListeners();
}

function setupEventListeners() {
    var hamburger = document.querySelector('.hamburger');
    var navLinks = document.querySelector('.nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    var searchBtn = document.querySelector('.search-btn');
    var searchInput = document.querySelector('.search-input');
    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }
    if (searchInput) {
        searchInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') { handleSearch(); }
        });
    }

    var findNearestBtn = document.getElementById('findNearestBtn');
    if (findNearestBtn) {
        findNearestBtn.addEventListener('click', handleFindNearestStation);
    }

    var modal = document.querySelector('.modal-overlay');
    var closeBtn = document.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', function () {
            if (modal) { modal.classList.remove('active'); }
            document.body.style.overflow = 'auto';
        });
    }
    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    var form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', handleBookingSubmit);
    }

    // Time-slot picker (Home booking modal)
    var dateIn = document.getElementById('bookingDate');
    var timeSlotsContainer = document.getElementById('bookingTimeSlots');
    if (timeSlotsContainer) {
        timeSlotsContainer.addEventListener('click', handleTimeSlotClick);
    }
    if (dateIn) {
        dateIn.addEventListener('change', handleBookingDateChange);
    }
}

function renderCities() {
    var grid = document.querySelector('.cities-grid');
    if (!grid) { return; }

    var all = getAllStations();
    var allCities = [...new Set(all.map(function (s) { return s.city; }))];

    var html = '';
    allCities.forEach(function (city) {
        var count = all.filter(function (s) { return s.city === city; }).length;
        html += '<div class="city-card" data-city="' + city + '">';
        html += '<h3>' + city + '</h3>';
        html += '<span>' + count + ' Station' + (count > 1 ? 's' : '') + '</span>';
        html += '</div>';
    });
    grid.innerHTML = html;

    document.querySelectorAll('.city-card').forEach(function (card) {
        card.addEventListener('click', function () {
            var city = card.dataset.city;
            document.querySelectorAll('.city-card').forEach(function (c) { c.classList.remove('active'); });
            card.classList.add('active');
            var filtered = getAllStations().filter(function (s) { return s.city === city; });
            renderStations(filtered);
            document.querySelector('.stations-section').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

function renderStations(stationsToRender, options) {
    options = options || {};
    var distanceKmList = options.distanceKmList;
    var highlightNearest = !!options.highlightNearest;

    var hint = document.getElementById('stationsDistanceHint');
    if (hint) {
        if (distanceKmList && distanceKmList.length === stationsToRender.length && stationsToRender.length > 0) {
            hint.hidden = false;
        } else {
            hint.hidden = true;
        }
    }

    var grid = document.querySelector('.stations-grid');
    if (!grid) { return; }

    if (stationsToRender.length === 0) {
        if (hint) { hint.hidden = true; }
        grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🔍</div><h3>No stations found</h3></div>';
        return;
    }

    grid.innerHTML = '<div class="loading"><div class="loading-spinner"></div>';

    setTimeout(function () {
        var html = '';
        stationsToRender.forEach(function (station, index) {
            var pClass = station.parking === 'Available' ? 'parking-available' : 'parking-unavailable';
            var cardClass = 'station-card fade-in';
            if (highlightNearest && index === 0) {
                cardClass += ' station-nearest';
            }
            var distKm = distanceKmList && typeof distanceKmList[index] === 'number' ? distanceKmList[index] : null;

            // Build station card HTML with proper div structure
            html += '<div class="' + cardClass + '" style="animation-delay:' + (index * 0.1) + 's">';

            // Image container
            html += '<div class="station-image-container">';
            html += '<img src="' + station.image + '" class="station-image" alt="' + station.name + '">';
            html += '<span class="station-badge">' + station.type + '</span>';
            html += '</div>';

            // Content
            html += '<div class="station-content">';
            html += '<h3>' + station.name + '</h3>';
            html += '<p class="station-address">📍 ' + station.city + '</p>';
            if (distKm !== null) {
                html += '<p class="station-distance">📏 Distance: ' + distKm.toFixed(2) + ' km</p>';
            }
            html += '<p>' + station.address + '</p>';

            // Details
            html += '<div class="station-details">';

            // Ports
            html += '<div class="station-detail">';
            html += '<span class="station-detail-icon">⚡</span>';
            html += '<span>' + station.ports + ' Ports</span>';
            html += '</div>';

            // Parking
            html += '<div class="station-detail">';
            html += '<span class="station-detail-icon">🚗</span>';
            html += '<span class="' + pClass + '">' + station.parking + '</span>';
            html += '</div>';

            // Cost
            html += '<div class="station-detail">';
            html += '<span class="station-detail-icon">💰</span>';
            html += '<span>₹' + station.cost + '/30min</span>';
            html += '</div>';

            html += '</div>'; // End station-details

            // Actions
            html += '<div class="station-actions">';
            html += '<a href="' + station.mapLink + '" target="_blank" class="btn btn-secondary">📍 Maps</a>';
            html += '<button class="btn btn-primary" onclick="openBookingModal(' + getAllStations().indexOf(station) + ')">🔋 Book</button>';
            html += '</div>';

            html += '</div>'; // End station-content
            html += '</div>'; // End station-card
        });

        grid.innerHTML = html;
    }, 500);
}

function handleSearch() {
    var input = document.querySelector('.search-input');
    if (!input) { return; }
    var q = input.value.toLowerCase().trim();
    if (!q) {
        renderStations(getAllStations());
        document.querySelectorAll('.city-card').forEach(function (c) { c.classList.remove('active'); });
        return;
    }
    document.querySelectorAll('.city-card').forEach(function (c) { c.classList.remove('active'); });
    var filtered = getAllStations().filter(function (s) {
        return s.name.toLowerCase().includes(q) || s.city.toLowerCase().includes(q) || s.address.toLowerCase().includes(q);
    });
    renderStations(filtered);
    document.querySelector('.stations-section').scrollIntoView({ behavior: 'smooth' });
}

function haversineKm(lat1, lon1, lat2, lon2) {
    var R = 6371;
    var toRad = function (deg) { return (deg * Math.PI) / 180; };
    var dLat = toRad(lat2 - lat1);
    var dLon = toRad(lon2 - lon1);
    var a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function setLocationStatus(message, kind) {
    var el = document.getElementById('locationStatus');
    if (!el) { return; }
    el.textContent = message || '';
    el.classList.remove('location-error', 'location-success');
    if (kind === 'error') { el.classList.add('location-error'); }
    if (kind === 'success') { el.classList.add('location-success'); }
}

function handleFindNearestStation() {
    var btn = document.getElementById('findNearestBtn');
    if (!navigator.geolocation) {
        setLocationStatus('Geolocation is not supported in this browser.', 'error');
        return;
    }

    setLocationStatus('Detecting your location...', 'success');
    if (btn) {
        btn.disabled = true;
        btn.textContent = '📍 Detecting...';
    }

    var geoOpts = { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 };

    navigator.geolocation.getCurrentPosition(
        function (pos) {
            var userLat = pos.coords.latitude;
            var userLng = pos.coords.longitude;

            var ranked = getAllStations().map(function (s) {
                return {
                    station: s,
                    km: haversineKm(userLat, userLng, Number(s.lat), Number(s.lng))
                };
            });
            ranked.sort(function (a, b) { return a.km - b.km; });

            var sortedStations = ranked.map(function (r) { return r.station; });
            var distanceKmList = ranked.map(function (r) { return r.km; });

            renderStations(sortedStations, {
                distanceKmList: distanceKmList,
                highlightNearest: true
            });

            var nearest = ranked[0];
            if (nearest && nearest.station) {
                setLocationStatus(
                    'Showing ' + sortedStations.length + ' stations (nearest first). Closest: ' +
                    nearest.station.name + ', ' + nearest.station.city + ' — ' + nearest.km.toFixed(2) + ' km.',
                    'success'
                );
            }

            document.querySelectorAll('.city-card').forEach(function (c) { c.classList.remove('active'); });
            var sec = document.querySelector('.stations-section');
            if (sec) { sec.scrollIntoView({ behavior: 'smooth' }); }

            if (btn) {
                btn.disabled = false;
                btn.textContent = '📍 Find Nearest Station';
            }
        },
        function (err) {
            var msg = 'Location unavailable. Please try again.';
            if (err && err.code === 1) {
                msg = 'Location access denied. Please enable location to find nearest stations.';
            } else if (err && err.code === 2) {
                msg = 'Location unavailable. Please try again or check your device settings.';
            } else if (err && err.code === 3) {
                msg = 'Location request timed out. Please try again.';
            }
            setLocationStatus(msg, 'error');
            if (btn) {
                btn.disabled = false;
                btn.textContent = '📍 Find Nearest Station';
            }
        },
        geoOpts
    );
}

// Booking Time-slot helpers
function pad2(n) {
    return String(n).padStart(2, '0');
}

function getLocalDateInputValue(d) {
    // Returns YYYY-MM-DD in local time (matches <input type="date"> expectations)
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}

function safeParseJSON(value, fallback) {
    try {
        if (!value) { return fallback; }
        return JSON.parse(value);
    } catch (e) {
        return fallback;
    }
}

function parseTimeToMinutes(timeStr) {
    // timeStr: "HH:MM"
    var m = String(timeStr).match(/^(\d{2}):(\d{2})$/);
    if (!m) { return null; }
    var hh = Number(m[1]);
    var mm = Number(m[2]);
    if (hh < 0 || hh > 23 || mm < 0 || mm > 59) { return null; }
    return hh * 60 + mm;
}

function buildDateTime(dateStr, timeStr) {
    // dateStr: "YYYY-MM-DD", timeStr: "HH:MM"
    return new Date(dateStr + 'T' + timeStr + ':00');
}

function formatSlotKeyToLabel(slotKey) {
    // slotKey: "HH:MM-HH:MM"
    if (!slotKey || typeof slotKey !== 'string') { return ''; }
    var parts = slotKey.split('-');
    if (parts.length !== 2) { return slotKey; }
    return parts[0] + ' – ' + parts[1];
}

function buildTimeSlots() {
    // Full 24h in 30-minute intervals (48 slots)
    var slots = [];
    for (var startMinutes = 0; startMinutes < 1440; startMinutes += 30) {
        var endMinutes = (startMinutes + 30) % 1440;
        var startH = Math.floor(startMinutes / 60);
        var startM = startMinutes % 60;
        var endH = Math.floor(endMinutes / 60);
        var endM = endMinutes % 60;
        var startStr = pad2(startH) + ':' + pad2(startM);
        var endStr = pad2(endH) + ':' + pad2(endM);
        var slotKey = startStr + '-' + endStr; // storage key
        var slotLabel = startStr + ' – ' + endStr; // UI label
        slots.push({ key: slotKey, label: slotLabel, startTime: startStr });
    }
    return slots;
}

function normalizeBookingTimeSlotKey(b) {
    // Supports both new booking format (b.timeSlot) and old format (b.time)
    if (!b) { return null; }
    if (b.timeSlot) { return b.timeSlot; }
    var t = b.time;
    if (!t || typeof t !== 'string') { return null; }

    var m = t.match(/^(\d{2}:\d{2})\s*[-–]\s*(\d{2}:\d{2})$/);
    if (m) {
        return m[1] + '-' + m[2];
    }

    // Old format: "HH:MM" assumed to be slot start
    var m2 = t.match(/^(\d{2}:\d{2})$/);
    if (m2) {
        var startStr = m2[1];
        var startMin = parseTimeToMinutes(startStr);
        if (startMin === null) { return null; }
        var endMin2 = (startMin + 30) % 1440;
        var endH2 = Math.floor(endMin2 / 60);
        var endM2 = endMin2 % 60;
        var endStr2 = pad2(endH2) + ':' + pad2(endM2);
        return startStr + '-' + endStr2;
    }

    return null;
}

function getBookedSlotKeys(stationName, dateStr) {
    var arr = safeParseJSON(localStorage.getItem('evBookings'), []);
    var booked = new Set();

    arr.forEach(function (b) {
        if (!b) { return; }
        if (b.station !== stationName) { return; }
        if (b.date !== dateStr) { return; }
        if (b.status === 'Cancelled' || b.status === 'Deleted') { return; }

        var key = normalizeBookingTimeSlotKey(b);
        if (key) { booked.add(key); }
    });

    return booked;
}

function clearBookingFormErrors() {
    var form = document.getElementById('bookingForm');
    if (!form) { return; }
    form.querySelectorAll('.form-group.error').forEach(function (g) {
        g.classList.remove('error');
        var e = g.querySelector('.error-message');
        if (e) { e.style.display = 'none'; }
    });
}

function renderBookingTimeSlots(dateStr) {
    var container = document.getElementById('bookingTimeSlots');
    var hiddenInput = document.getElementById('bookingTimeSlot');
    if (!container || !hiddenInput || !currentStation) { return; }

    container.innerHTML = '';

    var todayStr = getLocalDateInputValue(new Date());
    var slots = buildTimeSlots();
    var bookedKeys = getBookedSlotKeys(currentStation.name, dateStr);

    var selectedKey = hiddenInput.value;
    var selectedEnabled = false;

    // Disable all for past dates (extra safety beyond <input min>)
    var isPastDate = !!dateStr && dateStr < todayStr;
    var now = new Date();
    var isToday = dateStr === todayStr;

    slots.forEach(function (slot) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'time-slot-btn';
        btn.textContent = slot.label;
        btn.dataset.slotKey = slot.key;

        var slotStart = isToday ? buildDateTime(dateStr, slot.startTime) : null;
        var isPastTime = isPastDate || (isToday && slotStart < now);
        var isBooked = bookedKeys.has(slot.key);
        var disabled = isPastTime || isBooked;

        if (disabled) { btn.disabled = true; }

        if (selectedKey && selectedKey === slot.key && !disabled) {
            btn.classList.add('selected');
            selectedEnabled = true;
        }

        container.appendChild(btn);
    });

    if (selectedKey && !selectedEnabled) {
        hiddenInput.value = '';
    }
}

function selectTimeSlot(slotKey) {
    var hiddenInput = document.getElementById('bookingTimeSlot');
    var container = document.getElementById('bookingTimeSlots');
    if (!hiddenInput || !container) { return; }

    hiddenInput.value = slotKey;

    // UX: highlight selected button
    container.querySelectorAll('.time-slot-btn.selected').forEach(function (b) {
        b.classList.remove('selected');
    });
    var selectedBtn = container.querySelector('.time-slot-btn[data-slot-key="' + slotKey + '"]');
    if (selectedBtn) { selectedBtn.classList.add('selected'); }

    // Clear any previous validation error on time-slot picker
    var g = hiddenInput.closest('.form-group');
    if (g) {
        g.classList.remove('error');
        var e = g.querySelector('.error-message');
        if (e) { e.style.display = 'none'; }
    }

    // Persist selected slot in localStorage (draft)
    var dateIn = document.getElementById('bookingDate');
    if (currentStation && dateIn && dateIn.value) {
        localStorage.setItem('evBookingDraft', JSON.stringify({
            station: currentStation.name,
            date: dateIn.value,
            timeSlot: slotKey
        }));
    }
}

function handleTimeSlotClick(e) {
    var btn = e.target.closest('.time-slot-btn');
    if (!btn) { return; }
    if (btn.disabled) { return; }

    var slotKey = btn.dataset.slotKey;
    if (!slotKey) { return; }
    selectTimeSlot(slotKey);
}

function handleBookingDateChange(e) {
    var dateStr = e && e.target ? e.target.value : '';
    renderBookingTimeSlots(dateStr);
}

// Booking
function openBookingModal(idx) {
    currentStation = getAllStations()[idx];
    var form = document.getElementById('bookingForm');
    var modal = document.querySelector('.modal-overlay');
    var success = document.querySelector('.success-message');

    if (form) { form.reset(); clearBookingFormErrors(); }
    if (success) { success.classList.remove('show'); }

    var dateIn = document.getElementById('bookingDate');
    var todayStr = getLocalDateInputValue(new Date());
    if (dateIn && currentStation) {
        dateIn.min = todayStr;

        // Default to today or a valid saved draft
        var draft = safeParseJSON(localStorage.getItem('evBookingDraft'), null);
        var chosenDate = todayStr;
        var hiddenInput = document.getElementById('bookingTimeSlot');

        if (draft && draft.station === currentStation.name && draft.date && draft.date >= todayStr) {
            chosenDate = draft.date;
        }
        dateIn.value = chosenDate;

        if (hiddenInput) {
            hiddenInput.value = '';
            if (draft && draft.station === currentStation.name && draft.date === chosenDate && draft.timeSlot) {
                hiddenInput.value = draft.timeSlot;
            }
        }

        renderBookingTimeSlots(chosenDate);
    }

    if (modal) { modal.classList.add('active'); }
    document.body.style.overflow = 'hidden';
}

function handleBookingSubmit(e) {
    e.preventDefault();
    clearBookingFormErrors();

    var name = document.getElementById('bookingName').value.trim();
    var date = document.getElementById('bookingDate').value;
    var timeSlotKey = document.getElementById('bookingTimeSlot').value;
    var phone = document.getElementById('bookingPhone').value.trim();
    var valid = true;

    if (!name) { valid = false; showErr('bookingName', 'Name required'); }
    if (!date) { valid = false; showErr('bookingDate', 'Date required'); }

    var todayStr = getLocalDateInputValue(new Date());
    if (date && date < todayStr) {
        valid = false;
        showErr('bookingDate', 'Please select a valid date');
    }
    if (!timeSlotKey) { valid = false; showErr('bookingTimeSlot', 'Time slot required'); }
    if (!phone || phone.length < 10) { valid = false; showErr('bookingPhone', 'Valid phone required'); }

    if (!valid) { return; }

    // Validate time slot (past slots + duplicates)
    if (currentStation) {
        var isToday = date === todayStr;
        if (isToday) {
            var slotStartTime = String(timeSlotKey).split('-')[0];
            var slotStartDt = buildDateTime(date, slotStartTime);
            if (slotStartDt < new Date()) {
                showErr('bookingTimeSlot', 'Please select a future time slot');
                return;
            }
        }

        var bookedKeys = getBookedSlotKeys(currentStation.name, date);
        if (bookedKeys.has(timeSlotKey)) {
            showErr('bookingTimeSlot', 'This time slot is already booked. Please choose another slot.');
            renderBookingTimeSlots(date);
            return;
        }
    }

    var arr = safeParseJSON(localStorage.getItem('evBookings'), []);
    var slotAlreadyExists = arr.some(function (b) {
        if (!b) { return false; }
        if (b.station !== currentStation.name) { return false; }
        if (b.date !== date) { return false; }
        if (b.status === 'Cancelled' || b.status === 'Deleted') { return false; }
        return normalizeBookingTimeSlotKey(b) === timeSlotKey;
    });

    if (slotAlreadyExists) {
        showErr('bookingTimeSlot', 'This time slot is already booked. Please choose another slot.');
        renderBookingTimeSlots(date);
        return;
    }

    var booking = {
        id: Date.now(),
        name: name,
        station: currentStation.name,
        city: currentStation.city,
        date: date,
        time: formatSlotKeyToLabel(timeSlotKey),
        timeSlot: timeSlotKey,
        phone: phone,
        cost: currentStation.cost
    };

    arr.push(booking);
    localStorage.setItem('evBookings', JSON.stringify(arr));
    localStorage.removeItem('evBookingDraft');

    var success = document.querySelector('.success-message');
    if (success) { success.classList.add('show'); }

    setTimeout(function () {
        var modal = document.querySelector('.modal-overlay');
        if (modal) { modal.classList.remove('active'); }
        document.body.style.overflow = 'auto';
    }, 2000);
}

function showErr(id, msg) {
    var f = document.getElementById(id);
    if (!f) { return; }
    var g = f.closest('.form-group');
    if (g) {
        g.classList.add('error');
        var e = g.querySelector('.error-message');
        if (e) {
            e.textContent = msg;
            e.style.display = 'block';
        }
    }
}

// Login
function initLoginPage() {
    sessionStorage.removeItem('adminLoggedIn');
    sessionStorage.removeItem('stationLoggedIn');
    sessionStorage.removeItem('loggedStationName');

    var form = document.querySelector('.login-form');
    var err = document.querySelector('.login-error');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var u = document.getElementById('username').value.trim();
            var p = document.getElementById('password').value;

            // Admin login
            if (u === 'admin' && p === '1234') {
                sessionStorage.setItem('adminLoggedIn', 'true');
                window.location.href = 'dashboard.html';
                return;
            }

            // Station-specific login — check both hardcoded & registered stations
            var station = getAllStations().find(function (s) { return s.username === u && s.password === p; });
            if (station) {
                sessionStorage.setItem('stationLoggedIn', 'true');
                sessionStorage.setItem('loggedStationName', station.name);
                window.location.href = 'dashboard.html';
                return;
            }

            if (err) {
                err.classList.add('show');
                setTimeout(function () { err.classList.remove('show'); }, 3000);
            }
        });
    }

    // ── Registration Modal Logic ──────────────────────────────────
    var openBtn = document.getElementById('openRegModalBtn');
    var closeBtn = document.getElementById('closeRegModalBtn');
    var overlay = document.getElementById('regModalOverlay');
    var regForm = document.getElementById('regForm');

    function openRegModal() {
        if (overlay) {
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeRegModal() {
        if (overlay) {
            overlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    if (openBtn) { openBtn.addEventListener('click', openRegModal); }
    if (closeBtn) { closeBtn.addEventListener('click', closeRegModal); }
    if (overlay) {
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) { closeRegModal(); }
        });
    }

    if (regForm) { regForm.addEventListener('submit', handleRegSubmit); }
}

// ── Registration Form Submit Handler ─────────────────────────────
function showRegErr(id, msg) {
    var el = document.getElementById(id);
    if (!el) { return; }
    var g = el.closest('.form-group');
    if (g) {
        g.classList.add('error');
        var e = g.querySelector('.error-message');
        if (e) { e.textContent = msg; e.style.display = 'block'; }
    }
}

function clearRegErrors() {
    var form = document.getElementById('regForm');
    if (!form) { return; }
    form.querySelectorAll('.form-group.error').forEach(function (g) {
        g.classList.remove('error');
        var e = g.querySelector('.error-message');
        if (e) { e.style.display = 'none'; }
    });
}

function isValidUrl(str) {
    return typeof str === 'string' && (str.startsWith('http://') || str.startsWith('https://'));
}

function handleRegSubmit(e) {
    e.preventDefault();
    clearRegErrors();

    var name = document.getElementById('regName').value.trim();
    var city = document.getElementById('regCity').value.trim();
    var address = document.getElementById('regAddress').value.trim();
    var type = document.getElementById('regType').value;
    var portsRaw = document.getElementById('regPorts').value.trim();
    var costRaw = document.getElementById('regCost').value.trim();
    var parking = document.getElementById('regParking').value;
    var mapLink = document.getElementById('regMapLink').value.trim();
    var imageUrl = document.getElementById('regImage').value.trim();
    var username = document.getElementById('regUsername').value.trim();
    var password = document.getElementById('regPassword').value;

    var valid = true;

    if (!name) { showRegErr('regName', 'Station name is required.'); valid = false; }
    if (!city) { showRegErr('regCity', 'City is required.'); valid = false; }
    if (!address) { showRegErr('regAddress', 'Address is required.'); valid = false; }
    if (!type) { showRegErr('regType', 'Please select a charging type.'); valid = false; }
    if (!parking) { showRegErr('regParking', 'Please select parking status.'); valid = false; }

    var ports = parseInt(portsRaw, 10);
    if (!portsRaw || isNaN(ports) || ports < 1) {
        showRegErr('regPorts', 'Enter a valid port count (≥ 1).'); valid = false;
    }

    var cost = parseFloat(costRaw);
    if (!costRaw || isNaN(cost) || cost < 1) {
        showRegErr('regCost', 'Enter a valid cost (≥ 1).'); valid = false;
    }

    if (!isValidUrl(mapLink)) {
        showRegErr('regMapLink', 'Enter a valid URL (starting with http).'); valid = false;
    }

    // Image URL is optional; if provided it must look like a URL
    if (imageUrl && !isValidUrl(imageUrl)) {
        showRegErr('regImage', 'Enter a valid image URL or leave blank.'); valid = false;
    }

    if (!username) {
        showRegErr('regUsername', 'Username is required.'); valid = false;
    } else {
        // Check uniqueness across ALL stations (hardcoded + registered)
        var taken = getAllStations().some(function (s) {
            return s.username && s.username.toLowerCase() === username.toLowerCase();
        });
        // Also check admin
        if (username.toLowerCase() === 'admin') { taken = true; }
        if (taken) {
            showRegErr('regUsername', 'This username is already taken. Please choose another.'); valid = false;
        }
    }

    if (!password || password.length < 4) {
        showRegErr('regPassword', 'Password must be at least 4 characters.'); valid = false;
    }

    if (!valid) { return; }

    // Build new station object
    var newStation = {
        city: city,
        name: name,
        address: address,
        ports: ports,
        type: type,
        parking: parking,
        cost: cost,
        image: imageUrl || evStationImage,
        mapLink: mapLink,
        lat: 0,
        lng: 0,
        username: username,
        password: password
    };

    // Save to localStorage evStations array
    var existing = getRegisteredStations();
    existing.push(newStation);
    localStorage.setItem('evStations', JSON.stringify(existing));

    // Show success banner
    var successEl = document.getElementById('regSuccess');
    if (successEl) { successEl.classList.add('show'); }

    // Reset form and close modal after 2s
    var regForm = document.getElementById('regForm');
    if (regForm) { regForm.reset(); }

    setTimeout(function () {
        var overlay = document.getElementById('regModalOverlay');
        if (overlay) { overlay.classList.remove('active'); }
        document.body.style.overflow = 'auto';
        if (successEl) { successEl.classList.remove('show'); }
    }, 2200);
}
// ─────────────────────────────────────────────────────────────────

// Dashboard
function initDashboardPage() {
    var isAdmin = sessionStorage.getItem('adminLoggedIn');
    var isStation = sessionStorage.getItem('stationLoggedIn');
    loggedInStation = sessionStorage.getItem('loggedStationName');

    if (!isAdmin && !isStation) {
        window.location.href = 'login.html';
        return;
    }

    renderDashboard();

    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.onclick = function () {
            sessionStorage.removeItem('adminLoggedIn');
            sessionStorage.removeItem('stationLoggedIn');
            sessionStorage.removeItem('loggedStationName');
            window.location.href = 'login.html';
        };
    }

    var clearBtn = document.getElementById('clearAllBtn');
    if (clearBtn) {
        if (isAdmin) {
            clearBtn.style.display = 'inline-flex';
            clearBtn.onclick = function () {
                if (confirm('Delete all?')) {
                    localStorage.removeItem('evBookings');
                    allBookings = [];
                    renderDashboard();
                }
            };
        } else {
            clearBtn.style.display = 'none';
        }
    }

    var searchInput = document.getElementById('searchBookings');
    if (searchInput) {
        searchInput.addEventListener('input', function (e) {
            filterBookings(e.target.value);
        });
    }
}

function filterBookings(query) {
    var q = query.toLowerCase().trim();
    var filtered = allBookings;

    if (q) {
        filtered = filtered.filter(function (b) {
            return (b.name && b.name.toLowerCase().includes(q)) ||
                (b.station && b.station.toLowerCase().includes(q)) ||
                (b.city && b.city.toLowerCase().includes(q)) ||
                (b.date && b.date.toLowerCase().includes(q)) ||
                (b.phone && b.phone.toLowerCase().includes(q)) ||
                (b.status && b.status.toLowerCase().includes(q));
        });
    }

    renderBookingsTable(filtered);
}

function renderDashboard() {
    allBookings = JSON.parse(localStorage.getItem('evBookings') || '[]');

    var isAdmin = sessionStorage.getItem('adminLoggedIn');
    var isStation = sessionStorage.getItem('stationLoggedIn');
    loggedInStation = sessionStorage.getItem('loggedStationName');

    // Filter for station-specific login
    if (isStation && loggedInStation) {
        allBookings = allBookings.filter(function (b) { return b.station === loggedInStation; });
    }

    var total = document.getElementById('totalBookings');
    var today = document.getElementById('todayBookings');
    var stationTitle = document.getElementById('stationTitle');
    var tdy = new Date().toISOString().split('T')[0];

    if (total) { total.textContent = allBookings.length; }
    if (today) { today.textContent = allBookings.filter(function (b) { return b.date === tdy; }).length; }

    if (stationTitle && loggedInStation && !isAdmin) {
        stationTitle.textContent = loggedInStation;
    }

    var searchInput = document.getElementById('searchBookings');
    if (searchInput) { searchInput.value = ''; }

    renderBookingsTable(allBookings);
}

function renderBookingsTable(bookings) {
    var tbody = document.getElementById('bookingsTableBody');
    var noResults = document.getElementById('noResultsMessage');

    if (!tbody) { return; }

    if (bookings.length === 0) {
        tbody.innerHTML = '';
        if (noResults) { noResults.style.display = 'block'; }
        return;
    }

    if (noResults) { noResults.style.display = 'none'; }

    var sorted = bookings.sort(function (a, b) { return b.id - a.id; });
    var isAdmin = sessionStorage.getItem('adminLoggedIn');

    var html = '';
    sorted.forEach(function (b) {
        var cls = b.status === 'Completed' ? 'row-completed' : (b.status === 'Cancelled' ? 'row-cancelled' : '');
        var dis = b.status ? 'disabled' : '';
        var actions = '';

        if (isAdmin) {
            actions = '<button class="btn-complete" onclick="completeBooking(' + b.id + ')" ' + dis + '>✓</button>' +
                '<button class="btn-cancel" onclick="cancelBooking(' + b.id + ')" ' + dis + '>✕</button>' +
                '<button class="btn-delete-action" onclick="deleteBooking(' + b.id + ')">🗑️</button>';
        } else {
            actions = '<button class="btn-complete" onclick="completeBooking(' + b.id + ')" ' + dis + '>✓</button>' +
                '<button class="btn-cancel" onclick="cancelBooking(' + b.id + ')" ' + dis + '>✕</button>';
        }

        html += '<tr class="' + cls + '">';
        html += '<td>' + b.name + '</td>';
        html += '<td>' + b.station + '</td>';
        html += '<td>' + b.city + '</td>';
        html += '<td>' + b.date + '</td>';
        html += '<td>' + b.time + '</td>';
        html += '<td>' + b.phone + '</td>';
        html += '<td>₹' + b.cost + '</td>';
        html += '<td><span class="status-badge ' + (b.status || 'pending') + '">' + (b.status || 'Pending') + '</span></td>';
        html += '<td><div class="action-buttons">' + actions + '</div></td>';
        html += '</tr>';
    });

    tbody.innerHTML = html;
}

function deleteBooking(id) {
    if (!confirm('Delete?')) { return; }
    var allStoredBookings = JSON.parse(localStorage.getItem('evBookings') || '[]');
    var isAdmin = sessionStorage.getItem('adminLoggedIn');

    if (isAdmin) {
        allStoredBookings = allStoredBookings.filter(function (b) { return b.id !== id; });
        allBookings = allBookings.filter(function (b) { return b.id !== id; });
    } else {
        allStoredBookings.forEach(function (b) { if (b.id === id) { b.status = 'Deleted'; } });
        allBookings = allBookings.filter(function (b) { return b.id !== id; });
    }

    localStorage.setItem('evBookings', JSON.stringify(allStoredBookings));
    var q = document.getElementById('searchBookings');
    filterBookings(q ? q.value : '');
}

function completeBooking(id) {
    var allStoredBookings = JSON.parse(localStorage.getItem('evBookings') || '[]');
    allStoredBookings.forEach(function (b) { if (b.id === id) { b.status = 'Completed'; } });
    localStorage.setItem('evBookings', JSON.stringify(allStoredBookings));
    allBookings.forEach(function (b) { if (b.id === id) { b.status = 'Completed'; } });
    var q = document.getElementById('searchBookings');
    filterBookings(q ? q.value : '');
}

function cancelBooking(id) {
    var allStoredBookings = JSON.parse(localStorage.getItem('evBookings') || '[]');
    allStoredBookings.forEach(function (b) { if (b.id === id) { b.status = 'Cancelled'; } });
    localStorage.setItem('evBookings', JSON.stringify(allStoredBookings));
    allBookings.forEach(function (b) { if (b.id === id) { b.status = 'Cancelled'; } });
    var q = document.getElementById('searchBookings');
    filterBookings(q ? q.value : '');
}

// Global functions
window.openBookingModal = openBookingModal;
window.deleteBooking = deleteBooking;
window.completeBooking = completeBooking;
window.cancelBooking = cancelBooking;
