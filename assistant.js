/* ===============================
   UNIVERSAL AI ASSISTANT
=============================== */

let sending = false;

/* WAIT UNTIL PAGE LOADS */
document.addEventListener("DOMContentLoaded", () => {

    const page = document.body.dataset.page || "safety";

    /* API ROUTING */
    function getEndpoint() {
        if (page === "mental")
            return "http://127.0.0.1:8000/triage/mental";

        if (page === "physical")
            return "http://127.0.0.1:8000/triage/physical";

        return "http://127.0.0.1:8000/triage/safety";
    }

    /* FLOAT BUTTON */
    const btn = document.createElement("button");
    btn.innerHTML = "🤖";
    btn.title = "AI Assistant";
    btn.style.position = "fixed";
    btn.style.bottom = "25px";
    btn.style.right = "25px";
    btn.style.width = "60px";
    btn.style.height = "60px";
    btn.style.borderRadius = "50%";
    btn.style.border = "none";
    btn.style.background = "#6C63FF";
    btn.style.color = "white";
    btn.style.fontSize = "26px";
    btn.style.cursor = "pointer";
    btn.style.zIndex = "9999";
    btn.onclick = toggleAssistant;

    document.body.appendChild(btn);

    /* ASSISTANT WINDOW */
    const assistant = document.createElement("div");
    assistant.id = "ai-assistant";
    assistant.style.position = "fixed";
    assistant.style.bottom = "100px";
    assistant.style.right = "25px";
    assistant.style.width = "330px";
    assistant.style.height = "440px";
    assistant.style.background = "white";
    assistant.style.borderRadius = "14px";
    assistant.style.boxShadow = "0 10px 30px rgba(0,0,0,0.25)";
    assistant.style.display = "none";
    assistant.style.flexDirection = "column";
    assistant.style.overflow = "hidden";
    assistant.style.zIndex = "9999";

    assistant.innerHTML = `
        <div style="background:#6C63FF;color:white;padding:12px;font-weight:bold;display:flex;justify-content:space-between;">
            AI Support
            <span style="cursor:pointer" onclick="toggleAssistant()">✖</span>
        </div>

        <div id="ai-chat" style="flex:1;padding:10px;overflow-y:auto;font-size:14px;"></div>

        <div style="display:flex;border-top:1px solid #ddd;align-items:center;">
            <input id="ai-msg" placeholder="Type or speak..." style="flex:1;border:none;padding:10px;outline:none;">

            <button id="micBtn" title="Speak" style="
                border:none;
                background:transparent;
                font-size:20px;
                cursor:pointer;
                margin-right:5px;">
                🎤
            </button>

            <button id="sendBtn" style="
                border:none;
                background:#6C63FF;
                color:white;
                padding:10px 14px;
                cursor:pointer;">
                Send
            </button>
        </div>
    `;

    document.body.appendChild(assistant);

    /* AUTO GREETING */
    setTimeout(() => {
        if (page === "mental") {
            addMessage("AI", "I'm here to listen. You can share anything.");
        } else if (page === "physical") {
            addMessage("AI", "Tell me your symptoms and I'll guide you.");
        } else {
            addMessage("AI", "Are you safe right now? I'm here to help.");
        }
    }, 600);

    document.getElementById("sendBtn").onclick = sendAIMessage;
    document.getElementById("micBtn").onclick = startListening;

    document.addEventListener("keydown", e => {
        if (e.key === "Enter") sendAIMessage();
    });

    /* SEND MESSAGE */
    async function sendAIMessage() {

        if (sending) return;

        const input = document.getElementById("ai-msg");
        const message = input.value.trim();
        if (!message) return;

        sending = true;

        addMessage("You", message);
        input.value = "";

        const endpoint = getEndpoint();

        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(
                    page === "physical"
                    ? { symptoms: [message] }
                    : page === "mental"
                    ? { message: message }
                    : { text: message }
                )
            });

            const data = await res.json();

            addMessage("AI", data.reply || "I'm here to help.");

        } catch {
        addMessage("AI", "⚠️ Internet unavailable. Switching to Emergency Mode.");

        showOfflineEmergency();
        }

        sending = false;
    }

});

/* TOGGLE WINDOW */
function toggleAssistant() {
    const box = document.getElementById("ai-assistant");
    box.style.display = box.style.display === "none" ? "flex" : "none";
}

/* ADD MESSAGE */
function addMessage(sender, text) {
    const chat = document.getElementById("ai-chat");

    const msg = document.createElement("div");
    msg.style.marginBottom = "8px";

    if (sender === "You") {
        msg.style.textAlign = "right";
        msg.innerHTML = `<span style="background:#6C63FF;color:white;padding:6px 10px;border-radius:10px;">${text}</span>`;
    } else {
        msg.innerHTML = `<span style="background:#eee;padding:6px 10px;border-radius:10px;">${text}</span>`;
    }

    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;
}

/* VOICE INPUT */
function startListening() {

    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Voice recognition works only in Chrome.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";

    recognition.start();
    addMessage("AI", "🎤 Listening...");

    recognition.onresult = e => {
        document.getElementById("ai-msg").value =
            e.results[0][0].transcript;
    };
}
function showOfflineEmergency(){

    const chat = document.getElementById("ai-chat");

    const div = document.createElement("div");
    div.innerHTML = `
        <div style="background:#ff4d4d;padding:10px;border-radius:8px;color:white;">
            🚨 OFFLINE EMERGENCY MODE
            <br><br>
            📞 Emergency: 112
            <br>
            📞 Women Helpline: 181
            <br>
            📞 Mental Health Helpline: 1800-599-0019
            <br><br>
            Stay in a safe place.
            Share your location with trusted contacts.
        </div>
    `;

    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}