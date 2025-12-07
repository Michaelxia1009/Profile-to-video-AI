from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Profile2Video AI API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from app.routers import script, voice, video, upload, chat

app.include_router(script.router, prefix="/api/v1", tags=["script"])
app.include_router(voice.router, prefix="/api/v1", tags=["voice"])
app.include_router(video.router, prefix="/api/v1", tags=["video"])
app.include_router(upload.router, prefix="/api/v1", tags=["upload"])
app.include_router(chat.router, prefix="/api/v1", tags=["chat"])

from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os

# ... (API routers are included above)

# Mount static files
# We expect the frontend build to be in ../frontend/dist relative to this file
frontend_dist = os.path.join(os.path.dirname(os.path.dirname(__file__)), "frontend", "dist")

if os.path.exists(frontend_dist):
    app.mount("/assets", StaticFiles(directory=os.path.join(frontend_dist, "assets")), name="assets")

    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        # If API request, let it pass through (though routers should catch it first if defined above)
        if full_path.startswith("api/"):
            return {"error": "API endpoint not found"}
        
        # Serve static file if it exists
        file_path = os.path.join(frontend_dist, full_path)
        if os.path.exists(file_path) and os.path.isfile(file_path):
            return FileResponse(file_path)
            
        # Otherwise serve index.html for SPA routing
        return FileResponse(os.path.join(frontend_dist, "index.html"))
else:
    print(f"Warning: Frontend build directory not found at {frontend_dist}")
    
@app.get("/health")
async def health_check():
    return {"status": "healthy"}
