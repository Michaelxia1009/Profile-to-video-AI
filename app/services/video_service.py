import os
import requests
import time
from typing import Optional

REPLICATE_API_TOKEN = os.getenv("REPLICATE_API_TOKEN")
# SadTalker model version on Replicate
SADTALKER_VERSION = "a519cc0cfebaaeade068b23899165a11ec76aaa1d2b313d40d214f204ec957a3"

def generate_video(photo_url: str, audio_url: str, script: str = "") -> str:
    """
    Generates a talking head video using Replicate (SadTalker).
    Returns the prediction_id for status tracking.
    """
    if not REPLICATE_API_TOKEN:
        raise Exception("REPLICATE_API_TOKEN is not set")

    url = "https://api.replicate.com/v1/predictions"
    
    headers = {
        "Authorization": f"Bearer {REPLICATE_API_TOKEN}",
        "Content-Type": "application/json"
    }
    
    # SadTalker Payload
    data = {
        "version": SADTALKER_VERSION,
        "input": {
            "source_image": photo_url,
            "driven_audio": audio_url,
            "enhancer": "gfpgan", # Enhances face quality
            "preprocess": "full",
            "still": True # Reduces head movement for better stability
        }
    }
    
    print(f"Sending request to Replicate (SadTalker): {url}")
    print(f"Photo URL: {photo_url}")
    print(f"Audio URL: {audio_url}")
    
    response = requests.post(url, json=data, headers=headers)
    
    if response.status_code != 201:
        raise Exception(f"Replicate API Error: {response.text}")
        
    return response.json()["id"]

def check_video_status(prediction_id: str) -> Optional[str]:
    """
    Checks the status of the Replicate prediction.
    Returns the video URL if completed, None otherwise.
    """
    url = f"https://api.replicate.com/v1/predictions/{prediction_id}"
    
    headers = {
        "Authorization": f"Bearer {REPLICATE_API_TOKEN}"
    }
    
    response = requests.get(url, headers=headers)
    
    if response.status_code != 200:
        raise Exception(f"Replicate Status Error: {response.text}")
        
    data = response.json()
    print(f"Replicate status response: {data.get('status')}")
    status = data.get("status")
    
    if status == "succeeded":
        video_url = data.get("output")
        print(f"Replicate video URL: {video_url}")
        return video_url
    elif status == "failed":
        error_message = data.get("error", "Unknown error")
        raise Exception(f"Video generation failed: {error_message}")
    elif status == "canceled":
        raise Exception("Video generation was canceled")
        
    return None

