from pydantic import BaseModel
from typing import Optional, List
from enum import Enum

class PlatformVibe(str, Enum):
    LINKEDIN = "linkedin"
    HINGE = "hinge"
    INSTAGRAM = "instagram"

class WorkExperience(BaseModel):
    company: str
    role: str
    description: str
    start_date: str
    end_date: str

class UserProfile(BaseModel):
    name: str
    # LinkedIn
    current_company: Optional[str] = None
    school: Optional[str] = None
    degree: Optional[str] = None
    work_experiences: Optional[List[WorkExperience]] = None
    job_title: Optional[str] = None
    years_experience: Optional[int] = None
    key_achievements: Optional[List[str]] = None
    location: Optional[str] = None
    skills: Optional[List[str]] = None
    
    # Instagram
    instagram_username: Optional[str] = None
    bio: Optional[str] = None
    recent_highlight_1: Optional[str] = None
    recent_highlight_2: Optional[str] = None
    followers_count: Optional[str] = None
    following_count: Optional[str] = None
    posts_count: Optional[str] = None
    
    # Hinge
    age: Optional[int] = None
    height: Optional[str] = None
    hometown: Optional[str] = None
    looking_for: Optional[str] = None
    simple_pleasures: Optional[str] = None
    current_location: Optional[str] = None
    dating_intentions: Optional[str] = None
    love_language: Optional[str] = None
    smoking: Optional[str] = None
    
    hobbies: Optional[List[str]] = None
    dating_prompts: Optional[List[str]] = None
    vibe: PlatformVibe

class ScriptGenerationRequest(BaseModel):
    profile: UserProfile

class ScriptGenerationResponse(BaseModel):
    script: str
    vibe: PlatformVibe
