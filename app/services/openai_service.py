import os
from openai import OpenAI
from app.schemas import UserProfile, PlatformVibe

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def generate_script(profile: UserProfile) -> str:
    system_prompt = "You are an expert scriptwriter for social media video introductions. Write ONLY the spoken words. Do NOT include any stage directions, visual cues, or scene descriptions. The script MUST be in the first person ('I am...', 'My name is...')."
    
    user_prompt = f"Create a 30-second video script for {profile.name}. "
    
    if profile.vibe == PlatformVibe.LINKEDIN:
        system_prompt += " Focus on professional achievements, confidence, and clarity."
        user_prompt += f"Role: {profile.job_title}. "
        if profile.current_company:
            user_prompt += f"Current Company: {profile.current_company}. "
        if profile.location:
            user_prompt += f"Location: {profile.location}. "
        if profile.school:
            user_prompt += f"School: {profile.school}. "
        if profile.degree:
            user_prompt += f"Degree: {profile.degree}. "
        if profile.years_experience:
            user_prompt += f"Experience: {profile.years_experience} years. "
        if profile.skills:
            user_prompt += f"Skills: {', '.join(profile.skills)}. "
        if profile.work_experiences:
            for i, exp in enumerate(profile.work_experiences, 1):
                user_prompt += f"Work History {i}: {exp.role} at {exp.company} ({exp.start_date} - {exp.end_date}): {exp.description}. "
        if profile.key_achievements:
            user_prompt += f"Achievements: {', '.join(profile.key_achievements)}. "
        user_prompt += "Tone: Professional, articulate, confident. Start directly with 'Hi, I'm [Name]'."
        
    elif profile.vibe == PlatformVibe.HINGE:
        system_prompt += " Focus on personality, warmth, and a slightly flirtatious or conversational tone."
        if profile.age:
            user_prompt += f"Age: {profile.age}. "
        if profile.height:
            user_prompt += f"Height: {profile.height}. "
        if profile.current_location:
            user_prompt += f"Current Location: {profile.current_location}. "
        if profile.hometown:
            user_prompt += f"Hometown: {profile.hometown}. "
        if profile.dating_intentions:
            user_prompt += f"Looking for: {profile.dating_intentions}. "
        if profile.looking_for:
            user_prompt += f"I'm looking for: {profile.looking_for}. "
        if profile.simple_pleasures:
            user_prompt += f"My simple pleasures: {profile.simple_pleasures}. "
        if profile.love_language:
            user_prompt += f"My love language: {profile.love_language}. "
        if profile.hobbies:
            user_prompt += f"Interests: {', '.join(profile.hobbies)}. "
        user_prompt += "Tone: Conversational, warm, engaging. Start directly with 'Hey, I'm [Name]'."
        
    elif profile.vibe == PlatformVibe.INSTAGRAM:
        system_prompt += " Focus on lifestyle, high energy, and fast-paced delivery."
        if profile.instagram_username:
            user_prompt += f"Username: {profile.instagram_username}. "
        if profile.followers_count:
            user_prompt += f"Followers: {profile.followers_count}. "
        if profile.bio:
            user_prompt += f"Bio: {profile.bio}. "
        if profile.recent_highlight_1:
            user_prompt += f"Highlight 1: {profile.recent_highlight_1}. "
        if profile.recent_highlight_2:
            user_prompt += f"Highlight 2: {profile.recent_highlight_2}. "
        if profile.school:
            user_prompt += f"School: {profile.school}. "
        if profile.hobbies:
            user_prompt += f"Hobbies: {', '.join(profile.hobbies)}. "
        user_prompt += "Tone: High-energy, fast-paced, trendy. Start directly with 'What's up, I'm [Name]'."

    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ],
        max_tokens=200
    )
    
    return response.choices[0].message.content.strip()
