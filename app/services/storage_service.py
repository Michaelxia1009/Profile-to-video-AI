import os
import cloudinary
import cloudinary.uploader
from fastapi import UploadFile

# Configure Cloudinary
cloudinary.config( 
  cloud_name = os.getenv("CLOUDINARY_CLOUD_NAME"), 
  api_key = os.getenv("CLOUDINARY_API_KEY"), 
  api_secret = os.getenv("CLOUDINARY_API_SECRET"),
  secure = True
)

def upload_file(file: UploadFile) -> str:
    """
    Uploads a file to Cloudinary and returns the secure URL.
    """
    try:
        # Cloudinary can upload directly from the file-like object
        # We need to specify resource_type="auto" to handle both images and audio
        upload_result = cloudinary.uploader.upload(
            file.file, 
            resource_type="auto",
            folder="profile2video"
        )
        return upload_result["secure_url"]
    except Exception as e:
        print(f"Cloudinary Upload Error: {e}")
        raise e
