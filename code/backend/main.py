from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import random

app = FastAPI(title="SympaLink AI API")

# Enable CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class MoodRequest(BaseModel):
    text: str

class MoodResponse(BaseModel):
    mood: str
    confidence: float
    recommendation: str

MOODS = {
    "Stressed": [
        "Take a 5-minute deep breathing break.",
        "Try a quick grounding exercise: name 5 things you can see.",
        "Listen to some lo-fi beats to calm your mind."
    ],
    "Anxious": [
        "Focus on your immediate surroundings.",
        "Try the 4-7-8 breathing technique.",
        "Remember, you've handled tough days before."
    ],
    "Happy": [
        "Keep the momentum going! Share your joy with a friend.",
        "Write down what made you happy today.",
        "Try a new creative activity while you're feeling inspired."
    ],
    "Neutral": [
        "How about a short walk to refresh your perspective?",
        "Organize one small part of your workspace.",
        "Hydrate! A glass of water can make a difference."
    ]
}

@app.get("/")
async def root():
    return {"message": "Welcome to SympaLink Sympathetic AI API"}

@app.post("/analyze-mood", response_model=MoodResponse)
async def analyze_mood(request: MoodRequest):
    # This is a simulation of a more complex AI model
    # In a real scenario, we would use a library like Transformers/HuggingFace
    text = request.text.lower()
    
    if any(word in text for word in ["stress", "pressure", "work", "hard"]):
        mood = "Stressed"
    elif any(word in text for word in ["anxious", "worry", "fear", "scared"]):
        mood = "Anxious"
    elif any(word in text for word in ["happy", "good", "great", "awesome"]):
        mood = "Happy"
    else:
        mood = "Neutral"
        
    return {
        "mood": mood,
        "confidence": 0.92,
        "recommendation": random.choice(MOODS[mood])
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
