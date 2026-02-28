function goToPriority() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;

  if (name === "" || age < 1) {
    alert("Please enter valid details");
    return;
  }

  localStorage.setItem("username", name);
  window.location.href = "priority.html";
}

// Global variable to track selected option
let selectedOption = null;
let selectedType = null;

document.addEventListener("DOMContentLoaded", () => {
  const hello = document.getElementById("helloUser");
  if (hello) {
    hello.innerText = "Hello, " + localStorage.getItem("username");
  }

  const selected = localStorage.getItem("selected");
  if (selected) {
    loadOptions(selected);
  } else {
    // Show default options if no selection is made
    loadOptions('physical'); // Default to physical health options
  }
});

function selectOption(type) {
  localStorage.setItem("selected", type);
  window.location.href = "options.html";
}

function loadOptions(type) {
  const title = document.getElementById("optionTitle");
  const box = document.getElementById("optionsBox");
  
  // Update active state of category buttons
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelector(`[onclick="loadOptions('${type}')"]`).classList.add('active');
  
  selectedType = type; // Track current type
  
  const data = {
    physical: [
      { text: "Are you experiencing physical pain?", icon: "fa-user-md", description: "Check your physical symptoms" },
      { text: "Do you have chest pain or discomfort?", icon: "fa-heartbeat", description: "Evaluate chest-related symptoms" },
      { text: "Is this a medical emergency?", icon: "fa-ambulance", description: "Get immediate medical guidance" }
    ],
    mental: [
      { text: "Are you feeling anxious or stressed?", icon: "fa-brain", description: "Assess your emotional well-being" },
      { text: "Do you have trouble sleeping?", icon: "fa-cloud", description: "Evaluate anxiety symptoms" },
      { text: "Are you feeling down or depressed?", icon: "fa-smile", description: "Check your mood patterns" },
      { text: "Do you need emotional support?", icon: "fa-moon", description: "Evaluate sleep problems" }
    ],
    safety: [
      { text: "Do you feel unsafe right now?", icon: "fa-shield-alt", description: "Assess your safety situation" },
      { text: "Are you in an emergency situation?", icon: "fa-exclamation-triangle", description: "Get immediate safety help" },
      { text: "Do you need safety planning?", icon: "fa-lock", description: "Create safety strategies" },
      { text: "Are you experiencing harassment?", icon: "fa-user-shield", description: "Resources for harassment" }
    ]
  };

  const titles = {
    physical: "Physical Health Options",
    mental: "Mental Health Support", 
    safety: "Women's Safety Resources"
  };

  title.innerText = titles[type] || "Care Options";
  box.innerHTML = "";

  data[type].forEach(option => {
    const div = document.createElement("div");
    div.className = "option";
    div.onclick = () => {
      // Remove selected class from all options
      document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
      });
      
      // Add selected class to clicked option
      div.classList.add('selected');
      
      // Track selected option
      selectedOption = option.text;
    };
    
    div.innerHTML = `
      <div class="option-icon">
        <i class="fas ${option.icon}"></i>
      </div>
      <div class="option-content">
        <h3>${option.text}</h3>
        <p>${option.description}</p>
      </div>
    `;
    
    box.appendChild(div);
  });
}

function navigateToTriage(type, option) {
  // Map types to their respective files
  const fileMap = {
    physical: "next.html",
    mental: "mental.html",
    safety: "safety.html"
  };
  
  // Store the selected option for potential future use
  localStorage.setItem("lastSelected", option);
  
  // Navigate to the appropriate triage page
  window.location.href = fileMap[type];
}

function continueToTriage() {
  if (!selectedOption) {
    alert('Please select an option before continuing');
    return;
  }
  
  navigateToTriage(selectedType, selectedOption);
}
