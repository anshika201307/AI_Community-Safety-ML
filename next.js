// Physical Health App State
const physicalAppState = {
    selectedCategories: [],
    selectedSymptoms: [],
    currentStep: 'start'
};

// Physical Health Symptom Data
const physicalSymptomData = {
    skin: [
        { id: 'rash', name: 'Rash', risk: 'low' },
        { id: 'itching', name: 'Itching', risk: 'low' },
        { id: 'redness', name: 'Redness', risk: 'low' },
        { id: 'blisters', name: 'Blisters', risk: 'medium' },
        { id: 'dryness', name: 'Dryness/Flaking', risk: 'low' },
        { id: 'swelling', name: 'Swelling', risk: 'medium' }
    ],
    head: [
        { id: 'headache', name: 'Headache', risk: 'medium' },
        { id: 'dizziness', name: 'Dizziness', risk: 'high' },
        { id: 'neck_pain', name: 'Neck Pain', risk: 'medium' },
        { id: 'vision_changes', name: 'Vision Changes', risk: 'high' },
        { id: 'hearing_loss', name: 'Hearing Loss', risk: 'medium' },
        { id: 'facial_pain', name: 'Facial Pain', risk: 'medium' }
    ],
    chest: [
        { id: 'chest_pain', name: 'Chest Pain', risk: 'high' },
        { id: 'breathing_difficulty', name: 'Breathing Difficulty', risk: 'high' },
        { id: 'cough', name: 'Cough', risk: 'medium' },
        { id: 'palpitations', name: 'Heart Palpitations', risk: 'high' },
        { id: 'shortness_breath', name: 'Shortness of Breath', risk: 'high' }
    ],
    abdomen: [
        { id: 'stomach_pain', name: 'Stomach Pain', risk: 'medium' },
        { id: 'bloating', name: 'Bloating', risk: 'low' },
        { id: 'nausea', name: 'Nausea', risk: 'medium' },
        { id: 'vomiting', name: 'Vomiting', risk: 'medium' },
        { id: 'digestion_issues', name: 'Digestion Issues', risk: 'low' },
        { id: 'appetite_loss', name: 'Loss of Appetite', risk: 'medium' }
    ],
    limbs: [
        { id: 'joint_pain', name: 'Joint Pain', risk: 'medium' },
        { id: 'muscle_pain', name: 'Muscle Pain', risk: 'low' },
        { id: 'swelling', name: 'Swelling', risk: 'medium' },
        { id: 'stiffness', name: 'Stiffness', risk: 'low' },
        { id: 'limited_movement', name: 'Limited Movement', risk: 'medium' }
    ]
};

// Progress bar functions
function resetProgressBar() {
    document.querySelectorAll('.progress-step').forEach(step => {
        step.classList.remove('active', 'completed');
    });
    document.getElementById('step1').classList.add('active');
}

function updateProgress(step) {
    document.querySelectorAll('.progress-step').forEach((s, index) => {
        s.classList.remove('active', 'completed');
        if (index < step - 1) {
            s.classList.add('completed');
        } else if (index === step - 1) {
            s.classList.add('active');
        }
    });
}

function startPhysicalTriage() {
    document.getElementById('physical-start').classList.add('hidden');
    document.getElementById('physical-step1').classList.remove('hidden');
    physicalAppState.currentStep = 'step1';
    updateProgress(1);
}

function selectBodySection(category) {
    const card = document.querySelector(`[data-category="${category}"]`);
    const index = physicalAppState.selectedCategories.indexOf(category);
    
    if (index > -1) {
        physicalAppState.selectedCategories.splice(index, 1);
        card.classList.remove('selected');
    } else {
        physicalAppState.selectedCategories.push(category);
        card.classList.add('selected');
    }
    
    // Enable/disable continue button
    document.getElementById('physical-continue-btn').disabled = 
        physicalAppState.selectedCategories.length === 0;
}

function proceedToPhysicalSymptoms() {
    if (physicalAppState.selectedCategories.length === 0) return;
    
    document.getElementById('physical-step1').classList.add('hidden');
    document.getElementById('physical-step2').classList.remove('hidden');
    physicalAppState.currentStep = 'step2';
    updateProgress(2);
    
    // Generate symptom cards
    generatePhysicalSymptomCards();
}

function generatePhysicalSymptomCards() {
    const container = document.getElementById('physical-symptoms-cards');
    container.innerHTML = '';
    
    physicalAppState.selectedCategories.forEach(category => {
        const symptoms = physicalSymptomData[category];
        symptoms.forEach(symptom => {
            const card = document.createElement('div');
            card.className = 'symptom-card';
            card.dataset.symptom = symptom.id;
            card.dataset.category = category;
            card.dataset.risk = symptom.risk;
            card.onclick = () => selectPhysicalSymptom(symptom.id, category);
            
            card.innerHTML = `
                <div class="card-icon">
                    <span class="icon-text">${getPhysicalSymptomText(category)}</span>
                </div>
                <h4>${symptom.name}</h4>
                <p>Risk: ${symptom.risk}</p>
            `;
            
            container.appendChild(card);
        });
    });
}

function getPhysicalSymptomText(category) {
    const texts = {
        skin: 'SKIN',
        head: 'HEAD',
        chest: 'CHEST',
        abdomen: 'STOMACH',
        limbs: 'LIMBS'
    };
    return texts[category] || 'BODY';
}

function getPhysicalSymptomIcon(category) {
    const icons = {
        skin: 'fa-user',
        head: 'fa-user',
        chest: 'fa-heart',
        abdomen: 'fa-stomach',
        limbs: 'fa-child'
    };
    return icons[category] || 'fa-circle';
}

function selectPhysicalSymptom(symptomId, category) {
    const card = document.querySelector(`[data-symptom="${symptomId}"]`);
    const symptomObj = { id: symptomId, category: category };
    const existingIndex = physicalAppState.selectedSymptoms.findIndex(
        s => s.id === symptomId
    );
    
    if (existingIndex > -1) {
        physicalAppState.selectedSymptoms.splice(existingIndex, 1);
        card.classList.remove('selected');
    } else {
        physicalAppState.selectedSymptoms.push(symptomObj);
        card.classList.add('selected');
    }
}

function backToPhysicalStep1() {
    document.getElementById('physical-step2').classList.add('hidden');
    document.getElementById('physical-step1').classList.remove('hidden');
    physicalAppState.currentStep = 'step1';
    updateProgress(1);
}

function showPhysicalResults() {
    const selectedSymptoms = physicalAppState.selectedSymptoms;
    
    if (selectedSymptoms.length === 0) {
        alert('Please select at least one symptom to get results.');
        return;
    }
    
    // Calculate risk level
    const riskLevel = calculatePhysicalRiskLevel(selectedSymptoms);
    
    // Get recommendations
    const recommendations = getPhysicalRecommendations(riskLevel, selectedSymptoms);
    
    // Get resources
    const resources = getPhysicalResources(riskLevel);
    
    // Update risk panel
    updatePhysicalRiskPanel(riskLevel, recommendations, resources);
    
    // Show risk panel
    document.getElementById('risk-panel').classList.remove('hidden');
    
    // Update progress
    updateProgress(3);
}

function calculatePhysicalRiskLevel(symptoms) {
    let highRiskCount = 0;
    let mediumRiskCount = 0;
    
    symptoms.forEach(symptom => {
        const categorySymptoms = physicalSymptomData[symptom.category];
        const symptomData = categorySymptoms.find(s => s.id === symptom.id);
        if (symptomData) {
            if (symptomData.risk === 'high') highRiskCount++;
            else if (symptomData.risk === 'medium') mediumRiskCount++;
        }
    });
    
    if (highRiskCount > 0) return 'high';
    if (mediumRiskCount > 1) return 'high';
    if (mediumRiskCount > 0) return 'medium';
    return 'low';
}

function getPhysicalRecommendations(riskLevel, symptoms) {
    const recommendations = {
        high: [
            'Seek immediate medical attention or call emergency services',
            'Visit the nearest emergency room or urgent care',
            'Do not drive yourself if experiencing severe symptoms',
            'Have someone stay with you until medical help arrives'
        ],
        medium: [
            'Schedule an appointment with your primary care physician',
            'Monitor symptoms and seek care if they worsen',
            'Keep a symptom diary to track changes',
            'Consider telemedicine consultation for initial assessment'
        ],
        low: [
            'Try home care remedies and monitor symptoms',
            'Schedule a routine check-up if symptoms persist',
            'Maintain healthy lifestyle habits',
            'Use over-the-counter medications if appropriate'
        ]
    };
    
    return recommendations[riskLevel];
}

function getPhysicalResources(riskLevel) {
    const resources = {
        high: [
            { name: 'Emergency Services', url: 'tel:911' },
            { name: 'Find Emergency Room', url: '#' },
            { name: 'Urgent Care Locator', url: '#' }
        ],
        medium: [
            { name: 'Find Primary Care Doctor', url: '#' },
            { name: 'Telemedicine Services', url: '#' },
            { name: 'Health Insurance Resources', url: '#' }
        ],
        low: [
            { name: 'WebMD Symptom Checker', url: '#' },
            { name: 'Mayo Clinic Health Info', url: '#' },
            { name: 'CDC Health Guidelines', url: '#' }
        ]
    };
    
    return resources[riskLevel];
}

function updatePhysicalRiskPanel(riskLevel, recommendations, resources) {
    const indicator = document.getElementById('risk-indicator');
    const recommendationsList = document.getElementById('recommendations-list');
    const resourcesList = document.getElementById('resources-list');
    
    // Update risk indicator
    indicator.className = `risk-indicator ${riskLevel}`;
    indicator.innerHTML = `${riskLevel.toUpperCase()} ${getPhysicalRiskEmoji(riskLevel)}`;
    
    // Update recommendations
    recommendationsList.innerHTML = '';
    recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.textContent = rec;
        recommendationsList.appendChild(li);
    });
    
    // Update resources
    resourcesList.innerHTML = '';
    resources.forEach(resource => {
        const a = document.createElement('a');
        a.href = resource.url;
        a.className = 'resource-link';
        a.textContent = resource.name;
        if (resource.url.startsWith('tel:') || resource.url.startsWith('text:')) {
            a.onclick = (e) => {
                e.preventDefault();
                window.location.href = resource.url;
            };
        }
        resourcesList.appendChild(a);
    });
}

function getPhysicalRiskEmoji(riskLevel) {
    const emojis = {
        high: '',
        medium: '',
        low: ''
    };
    return emojis[riskLevel] || '';
}

function closeRiskPanel() {
    document.getElementById('risk-panel').classList.add('hidden');
}

// Emergency Functions
function showEmergencyContacts() {
    document.getElementById('emergency-modal').classList.remove('hidden');
}

function closeEmergencyModal() {
    document.getElementById('emergency-modal').classList.add('hidden');
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    // Close modals when clicking outside
    document.getElementById('emergency-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeEmergencyModal();
        }
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeEmergencyModal();
            closeRiskPanel();
        }
    });
});

async function getResults(selectedSymptoms = []) {

  if(selectedSymptoms.length === 0){
    alert("Please select symptoms first");
    return;
  }

  try {
    const res = await fetch("http://127.0.0.1:8000/triage/health", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ symptoms: selectedSymptoms })
    });

    const data = await res.json();

    alert(`Risk: ${data.risk}\nAdvice: ${data.advice}`);

  } catch (error) {
    console.error(error);
    alert("Server not reachable");
  }
}


