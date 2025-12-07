import { useState, useEffect } from 'react';
import { PlatformVibe, VoiceEngine, type UserProfile, type WorkExperience } from '../types';

interface WizardProps {
    onComplete: (profile: UserProfile, photo: File, voiceSample: File | null) => void;
}

export function Wizard({ onComplete }: WizardProps) {
    const [step, setStep] = useState(1);
    const [profile, setProfile] = useState<UserProfile>({
        name: '',
        gender: 'female',
        vibe: PlatformVibe.LINKEDIN,
        voiceEngine: VoiceEngine.ELEVENLABS,
        workExperiences: []
    });
    const [photo, setPhoto] = useState<File | null>(null);
    const [voiceSample, setVoiceSample] = useState<File | null>(null);

    const handleNext = () => setStep(s => s + 1);
    const handleBack = () => setStep(s => s - 1);

    // Load progress on mount
    useEffect(() => {
        const savedData = localStorage.getItem('profile2video_progress');
        if (savedData) {
            try {
                const { profile: savedProfile, step: savedStep } = JSON.parse(savedData);
                if (savedProfile) setProfile(savedProfile);
                if (savedStep) setStep(savedStep);
            } catch (e) {
                console.error("Failed to load progress", e);
            }
        }
    }, []);

    const saveProgress = () => {
        const data = { profile, step };
        localStorage.setItem('profile2video_progress', JSON.stringify(data));
        alert("Progress saved! 💾");
    };

    const clearProgress = () => {
        if (confirm("Are you sure? This will clear your saved data.")) {
            localStorage.removeItem('profile2video_progress');
            window.location.reload();
        }
    };

    const handleSubmit = () => {
        if (photo) {
            onComplete(profile, photo, voiceSample);
        }
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setPhoto(e.target.files[0]);
        }
    };

    const handleVoiceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setVoiceSample(e.target.files[0]);
        }
    };

    const addWorkExperience = () => {
        if ((profile.workExperiences?.length || 0) < 3) {
            setProfile({
                ...profile,
                workExperiences: [
                    ...(profile.workExperiences || []),
                    { company: '', role: '', description: '', startDate: '', endDate: '' }
                ]
            });
        }
    };

    const updateWorkExperience = (index: number, field: keyof WorkExperience, value: string) => {
        const newExperiences = [...(profile.workExperiences || [])];
        newExperiences[index] = { ...newExperiences[index], [field]: value };
        setProfile({ ...profile, workExperiences: newExperiences });
    };

    const removeWorkExperience = (index: number) => {
        const newExperiences = [...(profile.workExperiences || [])];
        newExperiences.splice(index, 1);
        setProfile({ ...profile, workExperiences: newExperiences });
    };

    // Icons
    const LinkedInIcon = () => (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
    );

    const InstagramIcon = () => (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
    );

    const HingeIcon = () => (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
    );

    const CheckIcon = () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    );

    const FemaleIcon = () => (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="10" r="6" />
            <path d="M12 16v6" />
            <path d="M8 19h8" />
        </svg>
    );

    const MaleIcon = () => (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="10" cy="14" r="6" />
            <path d="M20 4L14.5 9.5" />
            <path d="M14 4h6v6" />
        </svg>
    );

    // Preview Components
    const LinkedInPreview = () => (
        <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden', textAlign: 'left', fontSize: '14px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <div style={{ height: '60px', background: '#a0b4b7' }}></div>
            <div style={{ padding: '0 16px 16px 16px', position: 'relative' }}>
                <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: '#f3f4f6', border: '2px solid white', marginTop: '-36px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {photo ? <img src={URL.createObjectURL(photo)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ fontSize: '24px' }}>👤</span>}
                </div>
                <div style={{ marginTop: '12px' }}>
                    <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>{profile.name || 'Your Name'}</h3>
                    <p style={{ margin: '4px 0', color: '#1f2937' }}>{profile.job_title || 'Professional Headline'}</p>
                    <p style={{ margin: '4px 0', color: '#6b7280', fontSize: '12px' }}>
                        {profile.location || 'City, Country'} • <span style={{ color: '#0a66c2', fontWeight: 600 }}>Contact info</span>
                    </p>
                    <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                        <button style={{ padding: '6px 16px', borderRadius: '16px', fontSize: '14px', background: '#0a66c2' }}>Open to</button>
                        <button style={{ padding: '6px 16px', borderRadius: '16px', fontSize: '14px', background: 'white', border: '1px solid #0a66c2', color: '#0a66c2' }}>Add profile section</button>
                    </div>

                    {/* Experience Section Preview */}
                    <div style={{ marginTop: '24px', borderTop: '1px solid #e5e7eb', paddingTop: '16px' }}>
                        <h4 style={{ margin: '0 0 12px 0', fontSize: '16px' }}>Experience</h4>
                        {profile.workExperiences?.map((exp, i) => (
                            <div key={i} style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                                <div style={{ width: '48px', height: '48px', background: '#f3f4f6' }}></div>
                                <div>
                                    <div style={{ fontWeight: 600 }}>{exp.role || 'Role'}</div>
                                    <div>{exp.company || 'Company'}</div>
                                    <div style={{ color: '#6b7280', fontSize: '12px' }}>{exp.startDate} - {exp.endDate}</div>
                                </div>
                            </div>
                        ))}
                        {!profile.workExperiences?.length && profile.current_company && (
                            <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                                <div style={{ width: '48px', height: '48px', background: '#f3f4f6' }}></div>
                                <div>
                                    <div style={{ fontWeight: 600 }}>{profile.job_title}</div>
                                    <div>{profile.current_company}</div>
                                    <div style={{ color: '#6b7280', fontSize: '12px' }}>Present • {profile.location}</div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Education Section Preview */}
                    <div style={{ marginTop: '24px', borderTop: '1px solid #e5e7eb', paddingTop: '16px' }}>
                        <h4 style={{ margin: '0 0 12px 0', fontSize: '16px' }}>Education</h4>
                        <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                            <div style={{ width: '48px', height: '48px', background: '#f3f4f6' }}></div>
                            <div>
                                <div style={{ fontWeight: 600 }}>{profile.school || 'University'}</div>
                                <div>{profile.degree || 'Degree'}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const InstagramPreview = () => (
        <div style={{ background: 'white', border: '1px solid #dbdbdb', borderRadius: '3px', maxWidth: '350px', margin: '0 auto', textAlign: 'left', fontSize: '14px' }}>
            <div style={{ padding: '16px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{ width: '77px', height: '77px', borderRadius: '50%', background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)', padding: '2px' }}>
                    <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'white', padding: '2px', overflow: 'hidden' }}>
                        {photo ? <img src={URL.createObjectURL(photo)} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} /> : <div style={{ width: '100%', height: '100%', background: '#f3f4f6', borderRadius: '50%' }}></div>}
                    </div>
                </div>
                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                        <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 300 }}>{profile.instagram_username?.replace('@', '') || 'username'}</h2>
                        <button style={{ background: '#efefef', color: 'black', padding: '5px 9px', borderRadius: '4px', fontSize: '12px', fontWeight: 600, border: 'none' }}>Edit profile</button>
                    </div>
                    <div style={{ display: 'flex', gap: '20px', marginBottom: '12px', fontSize: '14px' }}>
                        <span><strong>{profile.posts_count || '0'}</strong> posts</span>
                        <span><strong>{profile.followers_count || '0'}</strong> followers</span>
                        <span><strong>{profile.following_count || '0'}</strong> following</span>
                    </div>
                    <div>
                        <div style={{ fontWeight: 600 }}>{profile.name}</div>
                        <div style={{ whiteSpace: 'pre-wrap' }}>{profile.bio || 'Bio...'}</div>
                    </div>
                </div>
            </div>
            {/* Highlights */}
            <div style={{ display: 'flex', gap: '16px', padding: '0 16px 16px 16px', overflowX: 'auto' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#efefef', border: '1px solid #dbdbdb', marginBottom: '4px' }}></div>
                    <div style={{ fontSize: '12px' }}>{profile.recent_highlight_1 || 'Highlight 1'}</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#efefef', border: '1px solid #dbdbdb', marginBottom: '4px' }}></div>
                    <div style={{ fontSize: '12px' }}>{profile.recent_highlight_2 || 'Highlight 2'}</div>
                </div>
            </div>
        </div>
    );

    const HingePreview = () => (
        <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '16px', overflow: 'hidden', maxWidth: '320px', margin: '0 auto', textAlign: 'left', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <div style={{ position: 'relative', height: '380px' }}>
                {photo ? <img src={URL.createObjectURL(photo)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '100%', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📷</div>}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px', background: 'linear-gradient(transparent, rgba(0,0,0,0.5))', color: 'white' }}>
                    <h2 style={{ margin: 0, fontSize: '28px', fontWeight: 700 }}>{profile.name}, {profile.age || '25'}</h2>
                    <p style={{ margin: '4px 0 0 0', fontSize: '14px', opacity: 0.9 }}>{profile.current_location || 'Current Location'}</p>
                </div>
            </div>
            <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                    {profile.height && <span style={{ padding: '4px 8px', background: '#f3f4f6', borderRadius: '4px', fontSize: '12px' }}>📏 {profile.height}</span>}
                    {profile.smoking && <span style={{ padding: '4px 8px', background: '#f3f4f6', borderRadius: '4px', fontSize: '12px' }}>🚬 {profile.smoking}</span>}
                    {profile.hometown && <span style={{ padding: '4px 8px', background: '#f3f4f6', borderRadius: '4px', fontSize: '12px' }}>🏠 {profile.hometown}</span>}
                </div>

                {profile.looking_for && (
                    <div style={{ marginBottom: '24px' }}>
                        <div style={{ fontSize: '12px', fontWeight: 600, color: '#6b7280', marginBottom: '4px' }}>I'm looking for</div>
                        <div style={{ fontSize: '18px', lineHeight: 1.4 }}>{profile.looking_for}</div>
                    </div>
                )}

                {profile.simple_pleasures && (
                    <div style={{ marginBottom: '24px' }}>
                        <div style={{ fontSize: '12px', fontWeight: 600, color: '#6b7280', marginBottom: '4px' }}>My simple pleasures</div>
                        <div style={{ fontSize: '18px', lineHeight: 1.4 }}>{profile.simple_pleasures}</div>
                    </div>
                )}

                {profile.love_language && (
                    <div style={{ marginBottom: '24px' }}>
                        <div style={{ fontSize: '12px', fontWeight: 600, color: '#6b7280', marginBottom: '4px' }}>My love language</div>
                        <div style={{ fontSize: '18px', lineHeight: 1.4 }}>{profile.love_language}</div>
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <div className="wizard-container fade-in">
            {/* Progress Bar */}
            <div className="step-indicator">
                {[1, 2, 3].map((i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                        <div className={`step-circle ${i <= step ? 'active' : ''}`}>
                            {i}
                        </div>
                        {i < 3 && <div className="step-line" style={{ background: i < step ? 'var(--color-primary)' : 'var(--color-border)' }} />}
                    </div>
                ))}
            </div>

            {/* Save Controls */}
            <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', gap: '0.5rem' }}>
                <button
                    onClick={saveProgress}
                    style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', background: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
                >
                    💾 Save
                </button>
                <button
                    onClick={clearProgress}
                    style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', background: 'transparent', color: '#ef4444', border: 'none' }}
                >
                    Clear
                </button>
            </div>

            {step === 1 && (
                <div className="step fade-in" style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Start Your Profile</h2>
                    <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', maxWidth: '600px', marginInline: 'auto' }}>
                        Choose your vibe and tell us who you are.
                    </p>

                    <div className="vibe-grid" style={{ marginBottom: '3rem' }}>
                        {/* LinkedIn Card */}
                        <div
                            className={`vibe-card ${profile.vibe === PlatformVibe.LINKEDIN ? 'selected' : ''}`}
                            onClick={() => setProfile({ ...profile, vibe: PlatformVibe.LINKEDIN })}
                        >
                            {profile.vibe === PlatformVibe.LINKEDIN && <div className="check-badge"><CheckIcon /></div>}
                            <div className="vibe-icon" style={{ background: '#0a66c2' }}>
                                <LinkedInIcon />
                            </div>
                            <h3>LinkedIn</h3>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Professional & Articulate</p>
                        </div>

                        {/* Instagram Card */}
                        <div
                            className={`vibe-card ${profile.vibe === PlatformVibe.INSTAGRAM ? 'selected' : ''}`}
                            onClick={() => setProfile({ ...profile, vibe: PlatformVibe.INSTAGRAM })}
                        >
                            {profile.vibe === PlatformVibe.INSTAGRAM && <div className="check-badge"><CheckIcon /></div>}
                            <div className="vibe-icon" style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}>
                                <InstagramIcon />
                            </div>
                            <h3>Instagram</h3>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>High Energy & Casual</p>
                        </div>

                        {/* Hinge Card */}
                        <div
                            className={`vibe-card ${profile.vibe === PlatformVibe.HINGE ? 'selected' : ''}`}
                            onClick={() => setProfile({ ...profile, vibe: PlatformVibe.HINGE })}
                        >
                            {profile.vibe === PlatformVibe.HINGE && <div className="check-badge"><CheckIcon /></div>}
                            <div className="vibe-icon" style={{ background: '#5b2c6f' }}>
                                <HingeIcon />
                            </div>
                            <h3>Hinge</h3>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Conversational & Flirty</p>
                        </div>
                    </div>

                    <div style={{ maxWidth: '400px', margin: '0 auto 2rem', textAlign: 'left' }}>
                        <div style={{ marginBottom: '1rem' }}>
                            <label>Full Name</label>
                            <input
                                value={profile.name}
                                onChange={e => setProfile({ ...profile, name: e.target.value })}
                                placeholder="Jane Doe"
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}
                            />
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <label>Gender (for voice selection)</label>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
                                <div
                                    onClick={() => setProfile({ ...profile, gender: 'male' })}
                                    style={{
                                        padding: '1.5rem',
                                        borderRadius: '12px',
                                        border: `1px solid ${profile.gender === 'male' ? 'var(--color-primary)' : 'var(--color-border)'}`,
                                        background: profile.gender === 'male' ? 'rgba(99, 102, 241, 0.05)' : 'var(--color-surface)',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        transition: 'all 0.3s ease',
                                        boxShadow: profile.gender === 'male' ? '0 4px 12px rgba(99, 102, 241, 0.15)' : 'none'
                                    }}
                                >
                                    <div style={{ color: profile.gender === 'male' ? '#3b82f6' : 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                                        <MaleIcon />
                                    </div>
                                    <span style={{ fontWeight: 600, color: profile.gender === 'male' ? 'var(--color-primary)' : 'var(--color-text)' }}>Male</span>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Masculine Voice</span>
                                </div>

                                <div
                                    onClick={() => setProfile({ ...profile, gender: 'female' })}
                                    style={{
                                        padding: '1.5rem',
                                        borderRadius: '12px',
                                        border: `1px solid ${profile.gender === 'female' ? 'var(--color-primary)' : 'var(--color-border)'}`,
                                        background: profile.gender === 'female' ? 'rgba(99, 102, 241, 0.05)' : 'var(--color-surface)',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        transition: 'all 0.3s ease',
                                        boxShadow: profile.gender === 'female' ? '0 4px 12px rgba(99, 102, 241, 0.15)' : 'none'
                                    }}
                                >
                                    <div style={{ color: profile.gender === 'female' ? '#ec4899' : 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                                        <FemaleIcon />
                                    </div>
                                    <span style={{ fontWeight: 600, color: profile.gender === 'female' ? 'var(--color-primary)' : 'var(--color-text)' }}>Female</span>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Feminine Voice</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleNext}
                        disabled={!profile.name}
                        style={{
                            background: '#0f172a',
                            padding: '1rem 3rem',
                            fontSize: '1.125rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            opacity: !profile.name ? 0.5 : 1,
                            cursor: !profile.name ? 'not-allowed' : 'pointer'
                        }}
                    >
                        Next Step <span>›</span>
                    </button>
                </div>
            )}

            {/* Step 2: Details (Previously Step 3) */}
            {step === 2 && (
                <div className="step fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
                    <div>
                        <h2>Details</h2>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>Tell us more about yourself.</p>

                        {profile.vibe === PlatformVibe.LINKEDIN && (
                            <>
                                <div style={{ marginBottom: '2rem' }}>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>Profile Overview</h3>
                                    <div style={{ marginBottom: '1rem' }}>
                                        <label>Professional Headline</label>
                                        <input value={profile.job_title || ''} onChange={e => setProfile({ ...profile, job_title: e.target.value })} placeholder="Senior Software Engineer" />
                                    </div>
                                    <div style={{ marginBottom: '1rem' }}>
                                        <label>Current Company</label>
                                        <input value={profile.current_company || ''} onChange={e => setProfile({ ...profile, current_company: e.target.value })} placeholder="Tech Corp" />
                                    </div>
                                    <div style={{ marginBottom: '1rem' }}>
                                        <label>Location</label>
                                        <input value={profile.location || ''} onChange={e => setProfile({ ...profile, location: e.target.value })} placeholder="San Francisco, CA" />
                                    </div>
                                    <div style={{ marginBottom: '1rem' }}>
                                        <label>Skills (comma separated)</label>
                                        <input value={profile.skills?.join(', ') || ''} onChange={e => setProfile({ ...profile, skills: e.target.value.split(',').map(s => s.trim()) })} placeholder="Python, React, AI" />
                                    </div>
                                </div>

                                <div style={{ marginBottom: '2rem' }}>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>Education</h3>
                                    <div style={{ marginBottom: '1rem' }}>
                                        <label>School</label>
                                        <input value={profile.school || ''} onChange={e => setProfile({ ...profile, school: e.target.value })} placeholder="University" />
                                    </div>
                                    <div style={{ marginBottom: '1rem' }}>
                                        <label>Degree</label>
                                        <input value={profile.degree || ''} onChange={e => setProfile({ ...profile, degree: e.target.value })} placeholder="BS Computer Science" />
                                    </div>
                                </div>

                                <div style={{ marginBottom: '1rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
                                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>Professional Experience</h3>
                                        {(profile.workExperiences?.length || 0) < 3 && (
                                            <button
                                                onClick={addWorkExperience}
                                                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', background: 'white', border: '1px solid var(--color-primary)', color: 'var(--color-primary)' }}
                                            >
                                                + Add Experience
                                            </button>
                                        )}
                                    </div>

                                    {profile.workExperiences?.map((exp, index) => (
                                        <div key={index} style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', border: '1px solid #e2e8f0' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                <span style={{ fontWeight: 600 }}>Experience {index + 1}</span>
                                                <button onClick={() => removeWorkExperience(index)} style={{ background: 'transparent', color: '#ef4444', padding: 0, fontSize: '0.875rem' }}>Remove</button>
                                            </div>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                                <input
                                                    placeholder="Company"
                                                    value={exp.company}
                                                    onChange={e => updateWorkExperience(index, 'company', e.target.value)}
                                                />
                                                <input
                                                    placeholder="Role"
                                                    value={exp.role}
                                                    onChange={e => updateWorkExperience(index, 'role', e.target.value)}
                                                />
                                            </div>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                                <input
                                                    placeholder="Start Date"
                                                    value={exp.startDate}
                                                    onChange={e => updateWorkExperience(index, 'startDate', e.target.value)}
                                                />
                                                <input
                                                    placeholder="End Date"
                                                    value={exp.endDate}
                                                    onChange={e => updateWorkExperience(index, 'endDate', e.target.value)}
                                                />
                                            </div>
                                            <textarea
                                                placeholder="Description / Achievements"
                                                value={exp.description}
                                                onChange={e => updateWorkExperience(index, 'description', e.target.value)}
                                                style={{ width: '100%', minHeight: '80px' }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {profile.vibe === PlatformVibe.INSTAGRAM && (
                            <>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Instagram Username</label>
                                    <input value={profile.instagram_username || ''} onChange={e => setProfile({ ...profile, instagram_username: e.target.value })} placeholder="@janedoe" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>School</label>
                                    <input value={profile.school || ''} onChange={e => setProfile({ ...profile, school: e.target.value })} placeholder="Yale" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Hobbies (comma separated)</label>
                                    <input value={profile.hobbies?.join(', ') || ''} onChange={e => setProfile({ ...profile, hobbies: e.target.value.split(',').map(s => s.trim()) })} placeholder="Music, Travel, Photography" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Followers Count</label>
                                    <input value={profile.followers_count || ''} onChange={e => setProfile({ ...profile, followers_count: e.target.value })} placeholder="1.2k" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Following Count</label>
                                    <input value={profile.following_count || ''} onChange={e => setProfile({ ...profile, following_count: e.target.value })} placeholder="500" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Posts Count</label>
                                    <input value={profile.posts_count || ''} onChange={e => setProfile({ ...profile, posts_count: e.target.value })} placeholder="100" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Bio</label>
                                    <textarea value={profile.bio || ''} onChange={e => setProfile({ ...profile, bio: e.target.value })} placeholder="Travel ✈️ | Food 🍝" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Recent Highlight 1</label>
                                    <input value={profile.recent_highlight_1 || ''} onChange={e => setProfile({ ...profile, recent_highlight_1: e.target.value })} placeholder="Bali Trip" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Recent Highlight 2</label>
                                    <input value={profile.recent_highlight_2 || ''} onChange={e => setProfile({ ...profile, recent_highlight_2: e.target.value })} placeholder="Foodie" />
                                </div>
                            </>
                        )}

                        {profile.vibe === PlatformVibe.HINGE && (
                            <>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Age</label>
                                    <input type="number" value={profile.age || ''} onChange={e => setProfile({ ...profile, age: parseInt(e.target.value) })} placeholder="28" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Height</label>
                                    <input value={profile.height || ''} onChange={e => setProfile({ ...profile, height: e.target.value })} placeholder="5'10" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Current Location</label>
                                    <input value={profile.current_location || ''} onChange={e => setProfile({ ...profile, current_location: e.target.value })} placeholder="Brooklyn" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Hometown</label>
                                    <input value={profile.hometown || ''} onChange={e => setProfile({ ...profile, hometown: e.target.value })} placeholder="Chicago" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>Dating Intentions</label>
                                    <input value={profile.dating_intentions || ''} onChange={e => setProfile({ ...profile, dating_intentions: e.target.value })} placeholder="Life partner" />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>I'm looking for...</label>
                                    <textarea value={profile.looking_for || ''} onChange={e => setProfile({ ...profile, looking_for: e.target.value })} />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>My simple pleasures...</label>
                                    <textarea value={profile.simple_pleasures || ''} onChange={e => setProfile({ ...profile, simple_pleasures: e.target.value })} />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label>My love language...</label>
                                    <textarea value={profile.love_language || ''} onChange={e => setProfile({ ...profile, love_language: e.target.value })} />
                                </div>
                            </>
                        )}

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button onClick={handleBack} style={{ background: 'transparent', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}>Back</button>
                            <button onClick={handleNext}>Next</button>
                        </div>
                    </div>

                    {/* Preview Column */}
                    <div style={{ position: 'sticky', top: '2rem' }}>
                        <h3 style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--color-text-muted)' }}>Live Preview</h3>
                        {profile.vibe === PlatformVibe.LINKEDIN && <LinkedInPreview />}
                        {profile.vibe === PlatformVibe.INSTAGRAM && <InstagramPreview />}
                        {profile.vibe === PlatformVibe.HINGE && <HingePreview />}
                    </div>
                </div>
            )}

            {/* Step 3: Media (Previously Step 4) */}
            {step === 3 && (
                <div className="step fade-in">
                    <h2>Media</h2>
                    <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>Upload your photo and voice.</p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        {/* Photo Upload */}
                        <div style={{
                            border: '2px dashed var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            padding: '2rem',
                            textAlign: 'center',
                            cursor: 'pointer',
                            background: 'var(--color-surface)'
                        }} onClick={() => document.getElementById('file-input')?.click()}>
                            {photo ? (
                                <img src={URL.createObjectURL(photo)} alt="Preview" style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: 'var(--radius-md)' }} />
                            ) : (
                                <div>
                                    <span style={{ fontSize: '2rem' }}>📸</span>
                                    <p>Upload Photo</p>
                                </div>
                            )}
                            <input
                                id="file-input"
                                type="file"
                                accept="image/*"
                                onChange={handlePhotoChange}
                                style={{ display: 'none' }}
                            />
                        </div>

                        {/* Voice Upload */}
                        <div style={{
                            border: '2px dashed var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            padding: '2rem',
                            textAlign: 'center',
                            cursor: 'pointer',
                            background: 'var(--color-surface)'
                        }} onClick={() => document.getElementById('voice-input')?.click()}>
                            {voiceSample ? (
                                <div>
                                    <span style={{ fontSize: '2rem' }}>🎤</span>
                                    <p>{voiceSample.name}</p>
                                    <audio controls src={URL.createObjectURL(voiceSample)} style={{ width: '100%', marginTop: '1rem' }} />
                                </div>
                            ) : (
                                <div>
                                    <span style={{ fontSize: '2rem' }}>🎙️</span>
                                    <p>Upload Voice (Optional)</p>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Upload an audio file containing your voice</p>
                                </div>
                            )}
                            <input
                                id="voice-input"
                                type="file"
                                accept="audio/*"
                                onChange={handleVoiceChange}
                                style={{ display: 'none' }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                        <button onClick={handleBack} style={{ background: 'transparent', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}>Back</button>
                        <button onClick={handleSubmit} disabled={!photo}>Generate Video</button>
                    </div>
                </div>
            )}
        </div>
    );
}
