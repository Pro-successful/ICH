// --- Hotspots Database ---
const KurukshetraHotspots = [
  // Spiritual & Sacred Landmarks
  { id: "1", name: "Gita Janamsthan (Jyotisar)", category: "spiritual", lat: 29.9572, lng: 76.7656, description: "The revered birthland of Bhagavad Gita under the holy banyan tree." },
  { id: "2", name: "Sri Krishna Arjun Temple", category: "spiritual", lat: 29.9575, lng: 76.7660, description: "Temple marking the divine dialogue between Bhagwan Krishna and Arjuna." },
  { id: "3", name: "Bhishma Kunda (Narkatari)", category: "spiritual", lat: 29.9419, lng: 76.8080, description: "Where Arjuna created a water spring to quench Bhishma Pitamah's thirst." },
  { id: "4", name: "Sri Venkateshwar Balaji Tirupati Temple", category: "spiritual", lat: 29.9660, lng: 76.8390, description: "Grand South-Indian architecture temple dedicated to Lord Venkateshwara." },
  { id: "5", name: "Brahma Sarovar", category: "spiritual", lat: 29.9620, lng: 76.8340, description: "One of Asia's largest man-made water tanks, legendary origin of universe." },
  { id: "6", name: "Radha Krishna Milan Mandir", category: "spiritual", lat: 29.9680, lng: 76.8350, description: "Sacred temple symbolizing the eternal divine devotion of Radha and Krishna." },
  { id: "7", name: "Abhimanyu Chakravyuh Sthal (Amin)", category: "spiritual", lat: 29.9180, lng: 76.9050, description: "Historic village Amin identified with the Mahabharata Chakravyuh battle." },
  { id: "8", name: "Bhadra Kali Shaktipeeth", category: "spiritual", lat: 29.9725, lng: 76.8406, description: "One of 51 holy Shaktipeeths where Pandavas performed rituals before war." },
  { id: "9", name: "Sthaneshwar Mahadev", category: "spiritual", lat: 29.9767, lng: 76.8375, description: "Ancient Shiva temple where Pandavas prayed for victory." },

  // Treasure House of Knowledge & Exploration (Museums & Science)
  { id: "10", name: "Kalpana Chawla Planetarium", category: "knowledge", lat: 29.9698, lng: 76.8492, description: "Astronomy center dedicated to astronaut Kalpana Chawla." },
  { id: "11", name: "Sri Krishna Museum", category: "knowledge", lat: 29.9655, lng: 76.8415, description: "Rich collection of artifacts depicting Lord Krishna and Mahabharata lore." },
  { id: "12", name: "Science Panorama", category: "knowledge", lat: 29.9662, lng: 76.8428, description: "Interactive science exhibits and grand 3D Mahabharata war panorama." },
  { id: "13", name: "Crocodile Farm (Bhor Saidan)", category: "knowledge", lat: 30.0520, lng: 76.7110, description: "Protected mugger crocodile breeding sanctuary." },
  { id: "14", name: "Dharohar Museum", category: "knowledge", lat: 29.9578, lng: 76.8182, description: "Preserving Haryanvi cultural heritage inside Kurukshetra University." },
  { id: "15", name: "1857 War Museum", category: "knowledge", lat: 29.9650, lng: 76.8410, description: "Exhibits commemorating Freedom Struggle and regional martyrs." },
  { id: "16", name: "Mahabharata Anubhav Kendra Museum", category: "knowledge", lat: 29.9570, lng: 76.7650, description: "Immersive multimedia experiences on Mahabharata epic at Jyotisar." }
];

// --- GeoJSON District Boundary Coordinates for Kurukshetra District ---
const kurukshetraBoundaryGeoJSON = {
  "type": "Feature",
  "geometry": {
    "type": "Polygon",
    "coordinates": [[
      [76.6210, 30.1420],
      [76.7840, 30.1850],
      [76.9450, 30.1280],
      [77.1020, 30.0350],
      [77.0680, 29.8920],
      [76.9240, 29.8350],
      [76.7510, 29.8120],
      [76.5820, 29.8950],
      [76.5410, 30.0210],
      [76.6210, 30.1420]
    ]]
  }
};

// --- Map & App State Variables ---
let map;
let userMarker = null;
let accuracyCircle = null;
let userCoords = null;
let routingControl = null;
let markers = [];
let currentTileLayer = null;
let currentTheme = 'dark'; // Default theme

// Map Tile URLs
const TILE_DARK = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
const TILE_LIGHT = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

// --- Initialize Map ---
function initMap() {
  map = L.map('map', {
    center: [29.9620, 76.8340],
    zoom: 12,
    zoomControl: false
  });

  // Set Initial Tile Layer (Dark)
  setMapTiles(TILE_DARK);

  // Render Kurukshetra District Dotted Boundary Layer
  renderDistrictBoundary();

  // Render Markers & UI Lists
  renderHotspotMarkers(KurukshetraHotspots);
  renderHotspotList(KurukshetraHotspots);
  
  // Attach Event Handlers
  setupEventListeners();
}

// --- Dynamic Map Tile Switcher ---
function setMapTiles(tileUrl) {
  if (currentTileLayer) {
    map.removeLayer(currentTileLayer);
  }
  currentTileLayer = L.tileLayer(tileUrl, {
    attribution: '&copy; OpenStreetMap & CartoDB',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);
}

// --- Render Dotted Kurukshetra District Boundary ---
function renderDistrictBoundary() {
  L.geoJSON(kurukshetraBoundaryGeoJSON, {
    style: function () {
      return {
        color: '#d4af37',       // Gold accent stroke color
        weight: 3,             // Stroke width
        dashArray: '6, 8',     // Dotted / dashed line pattern
        fillColor: '#d4af37',  // Soft background fill
        fillOpacity: 0.05      // Subtle translucent fill
      };
    }
  }).addTo(map);
}

// --- Theme Toggle Logic (Light / Dark) ---
function toggleTheme() {
  const body = document.documentElement;
  const themeIcon = document.getElementById('theme-icon');

  if (currentTheme === 'dark') {
    currentTheme = 'light';
    body.setAttribute('data-theme', 'light');
    themeIcon.className = 'fa-solid fa-moon';
    setMapTiles(TILE_LIGHT);
  } else {
    currentTheme = 'dark';
    body.removeAttribute('data-theme');
    themeIcon.className = 'fa-solid fa-sun';
    setMapTiles(TILE_DARK);
  }
}

// --- Render Map Markers ---
function renderHotspotMarkers(data) {
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  data.forEach(place => {
    const iconColor = place.category === 'spiritual' ? '#d4af37' : '#3498db';
    const iconShape = place.category === 'spiritual' ? 'fa-place-of-worship' : 'fa-landmark';

    const customIcon = L.divIcon({
      className: 'custom-map-pin',
      html: `<div style="background:${iconColor}; width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:#fff; box-shadow:0 0 10px rgba(0,0,0,0.4);"><i class="fa-solid ${iconShape}"></i></div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });

    const marker = L.marker([place.lat, place.lng], { icon: customIcon }).addTo(map);
    
    marker.bindPopup(`
      <div style="color:#111;">
        <h3 style="margin-bottom:4px; font-size:14px;">${place.name}</h3>
        <p style="font-size:12px; margin-bottom:8px; color:#555;">${place.description}</p>
        <button onclick="startNavigation('${place.id}')" style="background:#d4af37; color:#fff; border:none; padding:6px 10px; border-radius:4px; font-weight:bold; cursor:pointer; width:100%;">Navigate Here</button>
      </div>
    `);

    markers.push(marker);
  });
}

// --- Render Sidebar List ---
function renderHotspotList(data) {
  const container = document.getElementById('places-list');
  container.innerHTML = '';

  data.forEach(place => {
    const card = document.createElement('div');
    card.className = 'place-card';
    card.innerHTML = `
      <h4>${place.name}</h4>
      <p>${place.description}</p>
      <div class="place-card-footer">
        <span class="tag ${place.category}">${place.category === 'spiritual' ? 'Sacred' : 'Explore'}</span>
        <button class="nav-navigate-btn" onclick="startNavigation('${place.id}')">
          <i class="fa-solid fa-diamond-turn-right"></i> Navigate
        </button>
      </div>
    `;

    card.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-navigate-btn')) {
        map.flyTo([place.lat, place.lng], 16, { animate: true, duration: 1.5 });
      }
    });

    container.appendChild(card);
  });
}

// --- Live Geolocation Tracker ---
function trackUserLocation() {
  const statusTxt = document.getElementById('status-text');

  if (!navigator.geolocation) {
    statusTxt.innerText = "Geolocation not supported by your browser.";
    return;
  }

  statusTxt.innerText = "Acquiring live GPS satellite fix...";

  navigator.geolocation.watchPosition(
    (position) => {
      userCoords = [position.coords.latitude, position.coords.longitude];
      statusTxt.innerText = `Live GPS Active (Accuracy: ${Math.round(position.coords.accuracy)}m)`;

      if (!userMarker) {
        userMarker = L.marker(userCoords, {
          icon: L.divIcon({
            className: 'user-pin',
            html: `<div style="background:#e63946; width:18px; height:18px; border:3px solid #fff; border-radius:50%; box-shadow:0 0 12px #e63946;"></div>`,
            iconSize: [18, 18],
            iconAnchor: [9, 9]
          })
        }).addTo(map);

        accuracyCircle = L.circle(userCoords, { radius: position.coords.accuracy, color: '#e63946', opacity: 0.3 }).addTo(map);
        map.flyTo(userCoords, 14);
      } else {
        userMarker.setLatLng(userCoords);
        accuracyCircle.setLatLng(userCoords);
        accuracyCircle.setRadius(position.coords.accuracy);
      }
    },
    () => {
      statusTxt.innerText = "Unable to fetch live position. Defaulting to Kurukshetra center.";
      userCoords = [29.9620, 76.8340];
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

// --- Digital Navigation Engine (OSRM Routing) ---
function startNavigation(targetId) {
  const target = KurukshetraHotspots.find(h => h.id === targetId);
  if (!target) return;

  const startPt = userCoords ? userCoords : [29.9620, 76.8340];

  if (routingControl) map.removeControl(routingControl);

  const navPanel = document.getElementById('navigation-panel');
  const summaryBox = document.getElementById('route-summary');
  const directionsBox = document.getElementById('directions-list');

  navPanel.classList.remove('hidden');
  summaryBox.innerHTML = `Calculating turn-by-turn route to <b>${target.name}</b>...`;

  routingControl = L.Routing.control({
    waypoints: [
      L.latLng(startPt[0], startPt[1]),
      L.latLng(target.lat, target.lng)
    ],
    router: L.Routing.osrmv1({ serviceUrl: 'https://router.project-osrm.org/route/v1' }),
    lineOptions: {
      styles: [{ color: '#d4af37', weight: 6, opacity: 0.9 }]
    },
    createMarker: function() { return null; }
  }).addTo(map);

  routingControl.on('routesfound', function(e) {
    const route = e.routes[0];
    const distKm = (route.summary.totalDistance / 1000).toFixed(2);
    const timeMin = Math.round(route.summary.totalTime / 60);

    summaryBox.innerHTML = `
      <div><strong>Destination:</strong> ${target.name}</div>
      <div><strong>Distance:</strong> ${distKm} km | <strong>Est. Time:</strong> ${timeMin} mins</div>
    `;

    directionsBox.innerHTML = '';
    route.instructions.forEach(step => {
      const stepDiv = document.createElement('div');
      stepDiv.className = 'step-item';
      stepDiv.innerHTML = `
        <i class="fa-solid fa-diamond-turn-right"></i>
        <span>${step.text} (${Math.round(step.distance)}m)</span>
      `;
      directionsBox.appendChild(stepDiv);
    });

    map.fitBounds([startPt, [target.lat, target.lng]], { padding: [50, 50] });
  });
}

// --- Event Listeners & Search ---
function setupEventListeners() {
  // Theme Toggle Button Event
  document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);

  // Live location button
  document.getElementById('locate-btn').addEventListener('click', trackUserLocation);

  // Recenter map controls
  document.getElementById('recenter-btn').addEventListener('click', () => {
    if (userCoords) map.flyTo(userCoords, 15);
    else alert("Please activate Live Location first.");
  });

  document.getElementById('reset-view-btn').addEventListener('click', () => {
    map.flyTo([29.9620, 76.8340], 12);
  });

  // Category Filtering
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');

      const cat = e.target.dataset.category;
      const filtered = cat === 'all' ? KurukshetraHotspots : KurukshetraHotspots.filter(h => h.category === cat);
      
      renderHotspotList(filtered);
      renderHotspotMarkers(filtered);
    });
  });

  // Live Search Filter
  document.getElementById('search-input').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = KurukshetraHotspots.filter(h => 
      h.name.toLowerCase().includes(query) || h.description.toLowerCase().includes(query)
    );
    renderHotspotList(filtered);
    renderHotspotMarkers(filtered);
  });

  // Close Navigation Drawer
  document.getElementById('close-nav-btn').addEventListener('click', () => {
    document.getElementById('navigation-panel').classList.add('hidden');
    if (routingControl) map.removeControl(routingControl);
  });
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', initMap);
