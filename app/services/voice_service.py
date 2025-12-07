import os
import requests
from app.schemas import PlatformVibe

ELEVENLABS_API_KEY = os.getenv("ELEVENLABS_API_KEY")
ELEVENLABS_API_URL = "https://api.elevenlabs.io/v1/text-to-speech"

# Mapping vibes to specific Voice IDs (Gender-based)
VOICE_MAP = {
    PlatformVibe.LINKEDIN: {
        "female": "21m00Tcm4TlvDq8ikWAM", # Rachel (Professional)
        "male": "pNInz6obpgDQGcFmaJgB"    # Adam (Professional)
    },
    PlatformVibe.HINGE: {
        "female": "AZnzlk1XvdvUeBnXmlld", # Domi (Conversational)
        "male": "yoZ06aMxZJJ28mfd3POQ"    # Sam (Conversational)
    },
    PlatformVibe.INSTAGRAM: {
        "female": "MF3mGyEYCl7XYWbV9V6O", # Elli (Energetic)
        "male": "ErXwobaYiN019PkySvjV"    # Antoni (Energetic)
    }
}

def generate_audio(text: str, vibe: PlatformVibe, gender: str = "female") -> bytes:
    # Default to female if gender is not specified or invalid
    gender_key = gender.lower() if gender and gender.lower() in ["male", "female"] else "female"
    
    vibe_voices = VOICE_MAP.get(vibe)
    # Fallback to LinkedIn Female if vibe not found
    if not vibe_voices:
        voice_id = "21m00Tcm4TlvDq8ikWAM"
    else:
        voice_id = vibe_voices.get(gender_key, "21m00Tcm4TlvDq8ikWAM")

    url = f"{ELEVENLABS_API_URL}/{voice_id}"
    
    headers = {
        "Accept": "audio/mpeg",
        "Content-Type": "application/json",
        "xi-api-key": ELEVENLABS_API_KEY
    }
    
    data = {
        "text": text,
        "model_id": "eleven_multilingual_v2",
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.5
        }
    }
    
    response = requests.post(url, json=data, headers=headers)
    
    if response.status_code != 200:
        raise Exception(f"ElevenLabs API Error: {response.text}")
        
    return response.content
