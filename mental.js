// Mental Health App State
const mentalAppState = {
    selectedCategories: [],
    selectedSymptoms: [],
    currentStep: 'start'
};

// Mental Health Symptom Data
const mentalSymptomData = {
    mood: [
        { id: 'sadness', name: 'Persistent Sadness', risk: 'medium' },
        { id: 'hopelessness', name: 'Hopelessness', risk: 'high' },
        { id: 'loss_interest', name: 'Loss of Interest', risk: 'medium' },
        { id: 'guilt', name: 'Excessive Guilt', risk: 'medium' },
        { id: 'mood_swings', name: 'Mood Swings', risk: 'medium' }
    ],
    anxiety: [
        { id: 'worry', name: 'Excessive Worry', risk: 'medium' },
        { id: 'panic_attacks', name: 'Panic Attacks', risk: 'high' },
        { id: 'tension', name: 'Muscle Tension', risk: 'low' },
        { id: 'restlessness', name: 'Restlessness', risk: 'medium' },
        { id: 'irritability', name: 'Irritability', risk: 'low' }
    ],
    sleep: [
        { id: 'insomnia', name: 'Insomnia', risk: 'medium' },
        { id: 'oversleeping', name: 'Oversleeping', risk: 'medium' },
        { id: 'poor_quality', name: 'Poor Sleep Quality', risk: 'low' },
        { id: 'nightmares', name: 'Nightmares', risk: 'medium' },
        { id: 'sleep_anxiety', name: 'Sleep Anxiety', risk: 'medium' }
    ],
    cognitive: [
        { id: 'concentration', name: 'Poor Concentration', risk: 'medium' },
        { id: 'memory', name: 'Memory Issues', risk: 'medium' },
        { id: 'decision_making', name: 'Difficulty Making Decisions', risk: 'medium' },
        { id: 'confusion', name: 'Confusion', risk: 'high' },
        { id: 'brain_fog', name: 'Brain Fog', risk: 'medium' }
    ],
    social: [
        { id: 'isolation', name: 'Social Isolation', risk: 'medium' },
        { id: 'relationship_issues', name: 'Relationship Problems', risk: 'medium' },
        { id: 'social_anxiety', name: 'Social Anxiety', risk: 'medium' },
        { id: 'withdrawal', name: 'Social Withdrawal', risk: 'medium' },
        { id: 'loneliness', name: 'Persistent Loneliness', risk: 'medium' }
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

// Mental Health Functions
function startMentalTriage() {
    document.getElementById('mental-start').classList.add('hidden');
    document.getElementById('mental-step1').classList.remove('hidden');
    mentalAppState.currentStep = 'step1';
    updateProgress(1);
}

function selectMentalCategory(category) {
    const card = document.querySelector(`[data-category="${category}"]`);
    const index = mentalAppState.selectedCategories.indexOf(category);
    
    if (index > -1) {
        mentalAppState.selectedCategories.splice(index, 1);
        card.classList.remove('selected');
    } else {
        mentalAppState.selectedCategories.push(category);
        card.classList.add('selected');
    }
    
    document.getElementById('mental-continue-btn').disabled = 
        mentalAppState.selectedCategories.length === 0;
}

function proceedToMentalSymptoms() {
    if (mentalAppState.selectedCategories.length === 0) return;
    
    document.getElementById('mental-step1').classList.add('hidden');
    document.getElementById('mental-step2').classList.remove('hidden');
    mentalAppState.currentStep = 'step2';
    updateProgress(2);
    
    generateMentalSymptomCards();
}

function generateMentalSymptomCards() {
    const container = document.getElementById('mental-symptoms-cards');
    container.innerHTML = '';
    
    mentalAppState.selectedCategories.forEach(category => {
        const symptoms = mentalSymptomData[category];
        symptoms.forEach(symptom => {
            const card = document.createElement('div');
            card.className = 'symptom-card';
            card.dataset.symptom = symptom.id;
            card.dataset.category = category;
            card.dataset.risk = symptom.risk;
            card.onclick = () => selectMentalSymptom(symptom.id, category);
            
            card.innerHTML = `
                <div class="card-icon">
                    <i class="fas fa-${getMentalSymptomIcon(category)}"></i>
                </div>
                <h4>${symptom.name}</h4>
                <p>Risk: ${symptom.risk}</p>
            `;
            
            container.appendChild(card);
        });
    });
}

function getMentalSymptomIcon(category) {
    const icons = {
        mood: 'fa-smile',
        anxiety: 'fa-cloud',
        sleep: 'fa-moon',
        cognitive: 'fa-brain',
        social: 'fa-users'
    };
    return icons[category] || 'fa-circle';
}

function selectMentalSymptom(symptomId, category) {
    const card = document.querySelector(`[data-symptom="${symptomId}"]`);
    const symptomObj = { id: symptomId, category: category };
    const existingIndex = mentalAppState.selectedSymptoms.findIndex(
        s => s.id === symptomId
    );
    
    if (existingIndex > -1) {
        mentalAppState.selectedSymptoms.splice(existingIndex, 1);
        card.classList.remove('selected');
    } else {
        mentalAppState.selectedSymptoms.push(symptomObj);
        card.classList.add('selected');
    }
}

function backToMentalStep1() {
    document.getElementById('mental-step2').classList.add('hidden');
    document.getElementById('mental-step1').classList.remove('hidden');
    mentalAppState.currentStep = 'step1';
    updateProgress(1);
}

function showMentalResults() {
    const selectedSymptoms = mentalAppState.selectedSymptoms;
    
    if (selectedSymptoms.length === 0) {
        alert('Please select at least one symptom to get results.');
        return;
    }
    
    // Calculate risk level
    const riskLevel = calculateMentalRiskLevel(selectedSymptoms);
    
    // Get recommendations
    const recommendations = getMentalRecommendations(riskLevel, selectedSymptoms);
    
    // Get resources
    const resources = getMentalResources(riskLevel);
    
    // Update risk panel
    updateMentalRiskPanel(riskLevel, recommendations, resources);
    
    // Show risk panel
    document.getElementById('risk-panel').classList.remove('hidden');
    
    // Update progress
    updateProgress(3);
}

function calculateMentalRiskLevel(symptoms) {
    let highRiskCount = 0;
    let mediumRiskCount = 0;
    
    symptoms.forEach(symptom => {
        const categorySymptoms = mentalSymptomData[symptom.category];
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

function getMentalRecommendations(riskLevel, symptoms) {
    const recommendations = {
        high: [
            'Contact a mental health professional immediately',
            'Call crisis helpline: 1-800-273-8255',
            'Consider inpatient treatment if recommended',
            'Remove access to means of self-harm if applicable'
        ],
        medium: [
            'Schedule appointment with therapist or counselor',
            'Consider medication evaluation with psychiatrist',
            'Build support network with friends and family',
            'Practice stress management techniques daily'
        ],
        low: [
            'Practice self-care and stress management',
            'Maintain regular sleep schedule',
            'Exercise regularly and eat balanced meals',
            'Consider mindfulness or meditation apps'
        ]
    };
    
    return recommendations[riskLevel];
}

function getMentalResources(riskLevel) {
    const resources = {
        high: [
            { name: 'Crisis Text Line', url: 'text:HOME to 741741' },
            { name: 'National Suicide Prevention', url: 'tel:1-800-273-8255' },
            { name: 'Emergency Services', url: 'tel:911' }
        ],
        medium: [
            { name: 'Psychology Today Therapist Finder', url: '#' },
            { name: 'NAMI Support Groups', url: '#' },
            { name: 'BetterHelp Online Therapy', url: '#' }
        ],
        low: [
            { name: 'Calm App', url: '#' },
            { name: 'Headspace Meditation', url: '#' },
            { name: 'Mental Health America', url: '#' }
        ]
    };
    
    return resources[riskLevel];
}

function updateMentalRiskPanel(riskLevel, recommendations, resources) {
    const indicator = document.getElementById('risk-indicator');
    const recommendationsList = document.getElementById('recommendations-list');
    const resourcesList = document.getElementById('resources-list');
    
    // Update risk indicator
    indicator.className = `risk-indicator ${riskLevel}`;
    indicator.innerHTML = `${riskLevel.toUpperCase()} ${getMentalRiskEmoji(riskLevel)}`;
    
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

function getMentalRiskEmoji(riskLevel) {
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

async function sendMessage(){
  const input = document.getElementById("msg");
  const message = input.value;

  addMessage(message, "You");

  const res = await fetch("http://127.0.0.1:8000/triage/mental", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({ message })
  });

  const data = await res.json();

  addMessage(data.reply, "AI");

  input.value = "";
}
const symptomWeights = {
    "Persistent Sadness": 2,
    "Hopelessness": 4,
    "Loss of Interest": 2,
    "Excessive Guilt": 2,
    "Mood Swings": 2
};

function calculateRisk(selectedSymptoms) {
    let score = 0;

    selectedSymptoms.forEach(symptom => {
        score += symptomWeights[symptom] || 0;
    });

    if (score >= 6) return "high";
    if (score >= 3) return "medium";
    return "low";
}
const contacts = {
    india: {
        crisis: "Kiran Mental Health Helpline – 1800-599-0019",
        suicide: "AASRA – +91 9820466726",
        emergency: "Emergency – 112"
    }
};
function getProfessionalCare(riskLevel) {

    if (riskLevel === "high") {
        return [
            "Consult a psychiatrist immediately.",
            contacts.india.crisis,
            contacts.india.suicide,
            contacts.india.emergency
        ];
    }

    if (riskLevel === "medium") {
        return [
            "Book a therapy session within this week.",
            "Use Kiran Helpline for guidance: 1800-599-0019"
        ];
    }

    return [
        "Practice stress management techniques.",
        "Consider speaking with a counselor."
    ];
}

