interface VideoPlayerProps {
    videoUrl: string;
    onReset: () => void;
}

export function VideoPlayer({ videoUrl, onReset }: VideoPlayerProps) {
    return (
        <div className="video-player-container fade-in" style={{ textAlign: 'center' }}>
            <h2 style={{ marginBottom: '2rem' }}>Your Video is Ready!</h2>

            <div style={{
                width: '100%',
                maxWidth: '600px',
                margin: '0 auto 2rem',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)'
            }}>
                <video
                    src={videoUrl}
                    controls
                    autoPlay
                    style={{ width: '100%', display: 'block' }}
                />
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <a 
                    href={videoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ 
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0.75rem 1.5rem',
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--color-primary)',
                        color: 'white',
                        textDecoration: 'none',
                        fontWeight: 600,
                        transition: 'all 0.2s',
                        fontSize: '1rem',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.background = 'var(--color-primary-hover)';
                        e.currentTarget.style.transform = 'translateY(-1px)';
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.background = 'var(--color-primary)';
                        e.currentTarget.style.transform = 'none';
                    }}
                >
                    View / Download
                </a>
                <button onClick={onReset} style={{ background: 'transparent', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}>
                    Create Another
                </button>
            </div>
        </div>
    );
}
