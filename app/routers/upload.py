from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.storage_service import upload_file

router = APIRouter()

@router.post("/upload")
async def upload_image(file: UploadFile = File(...)):
    try:
        url = upload_file(file)
        return {"url": url}
    except Exception as e:
        print(f"Upload failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))
