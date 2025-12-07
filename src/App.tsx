import { useState } from 'react'
import './index.css'
import { Wizard } from './components/Wizard'
import { VideoPlayer } from './components/VideoPlayer'
import { ChatAssistant } from './components/ChatAssistant'
import type { UserProfile } from './types'
import { uploadPhoto, generateScript, generateVoice, generateVideo, checkVideoStatus } from './api'

function App() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleWizardComplete = async (profile: UserProfile, photo: File, voiceSample: File | null) => {
    setLoading(true);
    try {
      setStatusMessage('Uploading photo...');
      const photoUrl = await uploadPhoto(photo);

      let audioUrl = '';
      if (voiceSample) {
        setStatusMessage('Uploading voice sample...');
        // We can use the same uploadPhoto function as it handles generic file uploads
        const uploadedVoiceUrl = await uploadPhoto(voiceSample);
        console.log('Voice sample uploaded:', uploadedVoiceUrl);
        // TODO: Use this URL for voice cloning or direct audio
      }

      setStatusMessage('Generating script with GPT-4o...');
      const script = await generateScript(profile);

      setStatusMessage('Synthesizing voice...');
      const voiceBlob = await generateVoice(script, profile.vibe, profile.gender);

      const audioFile = new File([voiceBlob], "voice.mp3", { type: "audio/mpeg" });
      audioUrl = await uploadPhoto(audioFile);

      setStatusMessage('Animating video (this may take a minute)...');
      const videoId = await generateVideo(photoUrl, audioUrl, script);

      // Poll for status
      let completedUrl = null;
      while (!completedUrl) {
        await new Promise(r => setTimeout(r, 2000)); // Wait 2s
        completedUrl = await checkVideoStatus(videoId);
      }

      setVideoUrl(completedUrl);
    } catch (error) {
      console.error(error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
      setStatusMessage('');
    }
  };

  const handleReset = () => {
    setVideoUrl(null);
  };

  return (
    <div className="app-container fade-in">
      <header style={{ marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', background: 'linear-gradient(to right, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Profile2Video AI
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)' }}>
          Transform your profile into a dynamic video introduction.
        </p>
      </header>

      <main className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <div className="spinner" style={{
              width: '40px', height: '40px', border: '4px solid var(--color-border)',
              borderTopColor: 'var(--color-primary)', borderRadius: '50%',
              animation: 'spin 1s linear infinite', margin: '0 auto 2rem'
            }} />
            <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            <h3>Creating Magic...</h3>
            <p style={{ color: 'var(--color-text-muted)' }}>{statusMessage}</p>
          </div>
        ) : videoUrl ? (
          <VideoPlayer videoUrl={videoUrl} onReset={handleReset} />
        ) : (
          <Wizard onComplete={handleWizardComplete} />
        )}
      </main>
      <ChatAssistant />
    </div>
  )
}

export default App
