from fastapi import APIRouter, HTTPException, Response
from pydantic import BaseModel
from app.schemas import PlatformVibe
from app.services.voice_service import generate_audio

router = APIRouter()

class VoiceGenerationRequest(BaseModel):
    text: str
    vibe: PlatformVibe
    gender: str = "female"

@router.post("/generate-voice")
async def create_voice(request: VoiceGenerationRequest):
    try:
        audio_content = generate_audio(request.text, request.vibe, request.gender)
        return Response(content=audio_content, media_type="audio/mpeg")
    except Exception as e:
        print(f"Voice generation failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))
