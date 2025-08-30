// Smooth scroll to report section
function scrollToReport() {
  document.getElementById("report").scrollIntoView({ behavior: 'smooth' });
}

// Track issue status (Demo)
function trackIssue() {
  const issueId = document.getElementById("issueId").value;
  const statusResult = document.getElementById("statusResult");

  if(issueId.trim() === "") {
    statusResult.innerHTML = `<p style='color:red'>Please enter a valid Issue ID.</p>`;
  } else {
    statusResult.innerHTML = `
      <h3>Status for Issue ID: ${issueId}</h3>
      <ul>
        <li>📌 Reported</li>
        <li>✅ Verified</li>
        <li>⏳ Assigned to Department</li>
        <li>❌ Not Resolved Yet</li>
      </ul>
    `;
  }
}

// Initialize Leaflet Map
const map = L.map('map').setView([22.5726, 88.3639], 12); // Default Kolkata

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Demo marker
L.marker([22.5726, 88.3639]).addTo(map)
  .bindPopup('Example Civic Issue: Garbage Dump')
  .openPopup();
