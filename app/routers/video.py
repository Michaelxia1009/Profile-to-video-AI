from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.video_service import generate_video, check_video_status

router = APIRouter()

class VideoGenerationRequest(BaseModel):
    photo_url: str
    audio_url: str
    script: str

class VideoStatusResponse(BaseModel):
    status: str
    video_url: str = None

@router.post("/generate-video")
async def create_video(request: VideoGenerationRequest):
    try:
        video_id = generate_video(request.photo_url, request.audio_url, request.script)
        return {"video_id": video_id, "status": "processing"}
    except Exception as e:
        print(f"Video generation failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/video-status/{video_id}")
async def get_video_status(video_id: str):
    try:
        video_url = check_video_status(video_id)
        if video_url:
            return {"status": "completed", "video_url": video_url}
        return {"status": "processing"}
    except Exception as e:
        print(f"Video status check failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))
