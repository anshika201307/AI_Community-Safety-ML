// =============================
// APP STATE
// =============================
const safetyAppState = {
    selectedCategories: [],
    selectedSymptoms: [],
    currentStep: 'start'
};

// =============================
// SAFETY RISK DATA
// =============================
const safetyRiskData = {
    public: [
        { id: 'night_travel', name: 'Night Travel Alone', risk: 'high' },
        { id: 'unsafe_lighting', name: 'Poorly Lit Areas', risk: 'medium' },
        { id: 'crowded_areas', name: 'Unsafe Crowded Areas', risk: 'medium' },
        { id: 'transportation', name: 'Public Transport Concerns', risk: 'medium' },
        { id: 'stranger_danger', name: 'Stranger Harassment', risk: 'high' }
    ],
    home: [
        { id: 'domestic_violence', name: 'Domestic Violence', risk: 'high' },
        { id: 'unsafe_environment', name: 'Unsafe Living Environment', risk: 'high' },
        { id: 'stalking', name: 'Stalking', risk: 'high' },
        { id: 'privacy_violation', name: 'Privacy Violation', risk: 'medium' }
    ],
    digital: [
        { id: 'cyberbullying', name: 'Cyberbullying', risk: 'medium' },
        { id: 'online_harassment', name: 'Online Harassment', risk: 'medium' },
        { id: 'privacy_breach', name: 'Privacy Breach', risk: 'high' },
        { id: 'digital_stalking', name: 'Digital Stalking', risk: 'high' }
    ],
    harassment: [
        { id: 'sexual_harassment', name: 'Sexual Harassment', risk: 'high' },
        { id: 'verbal_abuse', name: 'Verbal Abuse', risk: 'medium' },
        { id: 'threats', name: 'Threats or Intimidation', risk: 'high' },
        { id: 'unwanted_attention', name: 'Unwanted Attention', risk: 'medium' }
    ]
};

// =============================
// TRIAGE FLOW
// =============================
function startSafetyTriage() {
    document.getElementById('safety-start').classList.add('hidden');
    document.getElementById('safety-step1').classList.remove('hidden');
}

function selectSafetyCategory(category) {
    const card = document.querySelector(`[data-category="${category}"]`);
    const index = safetyAppState.selectedCategories.indexOf(category);

    if (index > -1) {
        safetyAppState.selectedCategories.splice(index, 1);
        card.classList.remove('selected');
    } else {
        safetyAppState.selectedCategories.push(category);
        card.classList.add('selected');
    }

    document.getElementById('safety-continue-btn').disabled =
        safetyAppState.selectedCategories.length === 0;
}

function proceedToSafetySymptoms() {
    document.getElementById('safety-step1').classList.add('hidden');
    document.getElementById('safety-step2').classList.remove('hidden');
    generateSafetyRiskCards();
}

// =============================
// RISK CARD GENERATION
// =============================
function generateSafetyRiskCards() {
    const container = document.getElementById('safety-symptoms-cards');
    container.innerHTML = '';

    safetyAppState.selectedCategories.forEach(category => {
        safetyRiskData[category].forEach(risk => {
            const card = document.createElement('div');
            card.className = 'symptom-card';
            card.innerHTML = `
                <h4>${risk.name}</h4>
                <p>Risk: ${risk.risk}</p>
            `;
            card.onclick = () => selectSafetyRisk(risk.id, category, card);
            container.appendChild(card);
        });
    });
}

function selectSafetyRisk(id, category, card) {
    const existing = safetyAppState.selectedSymptoms.find(s => s.id === id);

    if (existing) {
        safetyAppState.selectedSymptoms =
            safetyAppState.selectedSymptoms.filter(s => s.id !== id);
        card.classList.remove('selected');
    } else {
        safetyAppState.selectedSymptoms.push({ id, category });
        card.classList.add('selected');
    }
}

// =============================
// RISK CALCULATION
// =============================
function calculateSafetyRiskLevel() {
    let high = 0;
    let medium = 0;

    safetyAppState.selectedSymptoms.forEach(r => {
        const data = safetyRiskData[r.category].find(x => x.id === r.id);
        if (data.risk === 'high') high++;
        if (data.risk === 'medium') medium++;
    });

    if (high > 0) return "high";
    if (medium > 1) return "high";
    if (medium > 0) return "medium";
    return "low";
}

// =============================
// RESULTS DISPLAY
// =============================
function showSafetyResults() {

    if (safetyAppState.selectedSymptoms.length === 0) {
        alert("Select at least one concern");
        return;
    }

    const riskLevel = calculateSafetyRiskLevel();

    document.getElementById("risk-panel").classList.remove("hidden");
    document.getElementById("risk-indicator").innerText =
        `Risk Level: ${riskLevel.toUpperCase()}`;

    displayRecommendations(riskLevel);
}

// =============================
// RECOMMENDATIONS
// =============================
function displayRecommendations(level) {

    const tips = {
        high: [
            "Move to a safe place immediately",
            "Call emergency services",
            "Contact trusted family/friends",
            "Avoid isolation"
        ],
        medium: [
            "Inform someone you trust",
            "Stay alert in surroundings",
            "Avoid unsafe locations",
            "Review privacy settings"
        ],
        low: [
            "Stay aware of surroundings",
            "Keep emergency contacts ready",
            "Share location when traveling"
        ]
    };

    const list = document.getElementById("recommendations-list");
    list.innerHTML = "";
    tips[level].forEach(t => {
        const li = document.createElement("li");
        li.textContent = t;
        list.appendChild(li);
    });
}

// =============================
// AI SAFETY DETECTION
// =============================
async function safetyCheck(message) {

    if (!message) return;

    const res = await fetch("http://127.0.0.1:8000/triage/safety", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ text: message })
    });

    const data = await res.json();

    if (data.emergency) {
        alert("⚠️ DANGER DETECTED!\nMove to a safe place & call emergency.");
    }

    alert(data.reply);
}

// =============================
// EMERGENCY ACTIONS
// =============================
function callHelp(){
    window.location.href = "tel:112";
}

function shareLocation(){
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            const link = `https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`;
            alert("Share this location with trusted contact:\n" + link);
        });
    } else {
        alert("Location not supported");
    }
}

// =============================
// QUICK VOICE HELP (future ready)
// =============================
function voiceHelpTrigger(text){
    if(text.toLowerCase().includes("help")){
        alert("Emergency keyword detected!");
        callHelp();
    }
}
