console.log("MAP JS LOADED");

// ==============================
// GLOBAL VARIABLES
// ==============================

let userLocation = null;
let safeRouteLine = null;
let safeMarker = null;

// ==============================
// INITIALIZE MAP
// ==============================

const map = L.map('map').setView([18.5204, 73.8567], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// ==============================
// LOAD REPORTS
// ==============================

let reports = JSON.parse(localStorage.getItem("unsafeReports")) || [];

const dangerIcon = L.icon({
    iconUrl: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
    iconSize: [32, 32]
});

reports.forEach(r => {
    L.marker([r.lat, r.lng], { icon: dangerIcon })
    .addTo(map)
    .bindPopup(`
        <b>⚠️ Unsafe Area</b><br>
        Reason: ${r.reason || "Not specified"}<br>
        Severity: ${r.severity || 3}/5<br>
        Reported at: ${r.time || "Unknown"}
    `);
});

// ==============================
// GEOLOCATION
// ==============================

if (navigator.geolocation) {

    navigator.geolocation.watchPosition(position => {

        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        userLocation = { lat, lng };

        L.marker([lat, lng]).addTo(map)
            .bindPopup("📍 You are here");

        map.setView([lat, lng], 15);

        evaluateSafetyZone();

    });

}

// ==============================
// SAFETY EVALUATION
// ==============================

async function evaluateSafetyZone() {

    if (!userLocation) return;

    let reportsWithin1km = 2; // calculate properly
    let avgSeverity = 3;
    let nearestDistance = 300;
    let isNight = (new Date().getHours() >= 22 || new Date().getHours() <= 5) ? 1 : 0;
    let reportDensity = 4;

    const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            reportsWithin1km,
            avgSeverity,
            nearestDistance,
            isNight,
            reportDensity
        })
    });

    const result = await response.json();

    updateUIFromML(result.riskLevel);
}

// ==============================
// UPDATE UI
// ==============================

function updateUIFromML(riskScore) {

    const banner = document.getElementById("top-banner");
    const meter = document.getElementById("safety-meter");

    let probability = Math.max(5, Math.min(95, 100 - (riskScore * 20)));

    let zoneText = "";
    let color = "";

    if (riskScore > 3) {
        zoneText = "🔴 HIGH RISK ZONE";
        color = "#e74c3c";
    }
    else if (riskScore > 1.5) {
        zoneText = "🟡 MODERATE RISK ZONE";
        color = "#f39c12";
    }
    else {
        zoneText = "🟢 SAFER ZONE";
        color = "#2ecc71";
    }

    banner.innerHTML = zoneText + "<br>Safety Probability: " + probability + "%";
    banner.style.background = color;
    meter.style.width = probability + "%";
}

// ==============================
// SAFE DIRECTION
// ==============================

function suggestSafeDirection() {

    if (!userLocation || reports.length === 0) return;

    const safeLat = userLocation.lat + 0.01;
    const safeLng = userLocation.lng + 0.01;

    fetch(`https://router.project-osrm.org/route/v1/driving/${userLocation.lng},${userLocation.lat};${safeLng},${safeLat}?overview=full&geometries=geojson`)
        .then(res => res.json())
        .then(data => {

            if (safeRouteLine) map.removeLayer(safeRouteLine);

            const routeCoords = data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);

            safeRouteLine = L.polyline(routeCoords, {
                color: "green",
                weight: 5
            }).addTo(map);
        });
}

// ==============================
// REPORT LOCATION
// ==============================

function reportLocation() {

    if (!userLocation) return;

    reports.push(userLocation);

    localStorage.setItem("unsafeReports", JSON.stringify(reports));

    alert("Unsafe location reported!");
    location.reload();
}

