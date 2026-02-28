from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI
import os

# ✅ Use environment variable for safety
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

app = FastAPI()

# ✅ allow frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------- DATA MODELS --------

class HealthInput(BaseModel):
    symptoms: list

class MentalInput(BaseModel):
    message: str

class SafetyInput(BaseModel):
    text: str

# -------- HEALTH TRIAGE --------

@app.post("/triage/health")
@app.post("/triage/health")
def health_support(data: HealthInput):
    symptoms = [s.lower() for s in data.symptoms]

    if "chest pain" in symptoms:
        return {"reply": "Chest pain can be serious. Seek medical help immediately."}

    if "fever" in symptoms and "cough" in symptoms:
        return {"reply": "You may have an infection. Rest, hydrate, and consult a doctor if symptoms persist."}

    if "headache" in symptoms:
        return {"reply": "Rest, hydrate, and reduce screen time. Seek care if severe or persistent."}

    return {"reply": "Monitor your symptoms. Consult a healthcare professional if they worsen."}

   

# -------- MENTAL SUPPORT --------

@app.post("/triage/mental")
@app.post("/triage/mental")
def mental_support(data: MentalInput):
    msg = data.message.lower()

    if "anxious" in msg or "panic" in msg:
        return {"reply": "Try slow breathing: inhale 4 seconds, hold 4, exhale 6. You are safe right now."}

    if "lonely" in msg or "alone" in msg:
        return {"reply": "You are not alone. Consider reaching out to someone you trust today."}

    if "hopeless" in msg:
        return {"reply": "You matter. Talking to a trusted person or counselor can help."}

    return {"reply": "I’m here to listen. Do you want to share what’s on your mind?"}


# -------- WOMEN SAFETY SUPPORT --------
@app.post("/triage/safety")
def safety_support(data: SafetyInput):
    text = data.text.lower()

    if any(word in text for word in ["follow", "stalking", "chasing"]):
        return {
            "reply": "Move to a crowded and well-lit area immediately. Call someone you trust and stay on the phone.",
            "emergency": True
        }

    if any(word in text for word in ["harass", "touch", "threat"]):
        return {
            "reply": "Create distance from the person and seek help from nearby people or authorities.",
            "emergency": True
        }

    if any(word in text for word in ["night", "alone", "dark"]):
        return {
            "reply": "Share your live location with a trusted contact and stay in well-lit areas.",
            "emergency": False
        }

    return {
        "reply": "Stay alert and trust your instincts. I'm here if you need guidance.",
        "emergency": False
    }

# -------- SERVER TEST --------

@app.get("/")
def home():
    return {"status": "running"}

