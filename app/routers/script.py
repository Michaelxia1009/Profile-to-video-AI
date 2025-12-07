from fastapi import APIRouter, HTTPException
from app.schemas import ScriptGenerationRequest, ScriptGenerationResponse
from app.services.openai_service import generate_script

router = APIRouter()

@router.post("/generate-script", response_model=ScriptGenerationResponse)
async def create_script(request: ScriptGenerationRequest):
    try:
        script = generate_script(request.profile)
        return ScriptGenerationResponse(script=script, vibe=request.profile.vibe)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
