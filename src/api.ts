import type { UserProfile } from './types';

export const API_BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '/api/v1' : 'http://localhost:8000/api/v1');

export async function uploadPhoto(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData
    });

    if (!response.ok) throw new Error('Failed to upload photo');
    const data = await response.json();
    return data.url;
}

export async function generateScript(profile: UserProfile): Promise<string> {
    const response = await fetch(`${API_BASE_URL}/generate-script`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile })
    });

    if (!response.ok) throw new Error('Failed to generate script');
    const data = await response.json();
    return data.script;
}

export async function generateVoice(text: string, vibe: string, gender: string): Promise<Blob> {
    const response = await fetch(`${API_BASE_URL}/generate-voice`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, vibe, gender })
    });

    if (!response.ok) throw new Error('Failed to generate voice');
    return response.blob();
}

export async function generateVideo(photoUrl: string, audioUrl: string, script: string): Promise<string> {
    const response = await fetch(`${API_BASE_URL}/generate-video`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ photo_url: photoUrl, audio_url: audioUrl, script: script })
    });

    if (!response.ok) throw new Error('Failed to start video generation');
    const data = await response.json();
    return data.video_id;
}

export async function checkVideoStatus(videoId: string): Promise<string | null> {
    const response = await fetch(`${API_BASE_URL}/video-status/${videoId}`);
    if (!response.ok) throw new Error('Failed to check status');
    const data = await response.json();
    return data.status === 'completed' ? data.video_url : null;
}
