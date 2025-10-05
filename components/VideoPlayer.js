function VideoPlayer({ videoData, ambientMode, onAmbientToggle }) {
  try {
    if (!videoData) {
      return (
        <div className="video-player bg-gray-800 aspect-video flex items-center justify-center" data-name="player-loading" data-file="components/VideoPlayer.js">
          <div className="text-center">
            <div className="w-12 h-12 border-3 border-[var(--primary-color)] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-[var(--text-secondary)]">Loading player...</p>
          </div>
        </div>
      );
    }

    const videoId = videoData.id.videoId;
    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;

    return (
      <div className="relative mb-6" data-name="video-player" data-file="components/VideoPlayer.js">
        <div className="video-player aspect-video">
          <iframe
            src={embedUrl}
            title={videoData.snippet.title}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        
        {/* Ambient Mode Toggle */}
        <button
          onClick={() => onAmbientToggle(!ambientMode)}
          className={`absolute top-4 right-4 glass-card p-3 hover:bg-[var(--glass-border)] transition-all duration-200 ${
            ambientMode ? 'bg-[var(--primary-color)] bg-opacity-20' : ''
          }`}
          title="Toggle Ambient Mode"
        >
          <div className={`icon-palette text-xl ${ambientMode ? 'text-[var(--primary-color)]' : 'text-white'}`}></div>
        </button>
      </div>
    );
  } catch (error) {
    console.error('VideoPlayer component error:', error);
    return null;
  }
}