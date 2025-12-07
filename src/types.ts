export const PlatformVibe = {
    LINKEDIN: "linkedin",
    HINGE: "hinge",
    INSTAGRAM: "instagram"
} as const;

export type PlatformVibe = typeof PlatformVibe[keyof typeof PlatformVibe];

export const VoiceEngine = {
    MINIMAX: "minimax",
    ELEVENLABS: "elevenlabs"
} as const;

export type VoiceEngine = typeof VoiceEngine[keyof typeof VoiceEngine];

export interface WorkExperience {
    company: string;
    role: string;
    description: string;
    startDate: string;
    endDate: string;
}

export interface UserProfile {
    name: string;
    gender: 'male' | 'female';
    // LinkedIn
    current_company?: string;
    school?: string;
    degree?: string;
    workExperiences?: WorkExperience[];
    job_title?: string;
    years_experience?: number;
    key_achievements?: string[];
    location?: string;
    skills?: string[];

    // Instagram
    instagram_username?: string;
    bio?: string;
    recent_highlight_1?: string;
    recent_highlight_2?: string;
    followers_count?: string;
    following_count?: string;
    posts_count?: string;

    // Hinge
    age?: number;
    height?: string;
    hometown?: string;
    looking_for?: string;
    simple_pleasures?: string;
    current_location?: string;
    dating_intentions?: string;
    love_language?: string;
    smoking?: string;

    hobbies?: string[];
    dating_prompts?: string[];
    vibe: PlatformVibe;
    voiceEngine: VoiceEngine;
}

export interface WizardState {
    step: number;
    profile: UserProfile;
    photoFile: File | null;
    generatedScript: string | null;
    generatedVideoUrl: string | null;
    isGenerating: boolean;
}
