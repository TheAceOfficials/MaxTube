function HeroSection({ heroVideo }) {
  try {
    if (!heroVideo) {
      return (
        <section className="relative h-screen flex items-center justify-center" data-name="hero-loading" data-file="components/HeroSection.js">
          <div className="text-center">
            <div className="w-12 h-12 border-3 border-[var(--primary-color)] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-[var(--text-secondary)]">Loading featured content...</p>
          </div>
        </section>
      );
    }

    const watchVideo = () => {
      window.location.href = `watch.html?v=${heroVideo.id.videoId}`;
    };

    return (
      <section 
        id="home"
        className="relative h-screen flex items-center justify-center overflow-hidden"
        data-name="hero-section" 
        data-file="components/HeroSection.js"
      >
        {/* Background Video Thumbnail */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroVideo.snippet.thumbnails.maxres?.url || heroVideo.snippet.thumbnails.high.url}
            alt={heroVideo.snippet.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-darker)] via-transparent to-transparent opacity-90"></div>
          <div className="absolute inset-0 bg-black opacity-40"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 md:px-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-shadow leading-tight">
            {heroVideo.snippet.title}
          </h1>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto leading-relaxed">
            {heroVideo.snippet.description.substring(0, 150)}...
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={watchVideo}
              className="btn-primary flex items-center space-x-3 text-lg px-8 py-4"
            >
              <div className="icon-play text-xl"></div>
              <span>Watch Now</span>
            </button>
            <button className="glass-card px-8 py-4 text-lg hover:bg-[var(--glass-border)] transition-colors duration-200 flex items-center space-x-3">
              <div className="icon-plus text-xl"></div>
              <span>Add to Watchlist</span>
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center space-x-6 text-sm text-[var(--text-secondary)]">
            <span className="flex items-center space-x-2">
              <div className="icon-eye text-base"></div>
              <span>{parseInt(heroVideo.statistics?.viewCount || 0).toLocaleString()} views</span>
            </span>
            <span className="flex items-center space-x-2">
              <div className="icon-thumbs-up text-base"></div>
              <span>{parseInt(heroVideo.statistics?.likeCount || 0).toLocaleString()}</span>
            </span>
            <span className="flex items-center space-x-2">
              <div className="icon-calendar text-base"></div>
              <span>{new Date(heroVideo.snippet.publishedAt).toLocaleDateString()}</span>
            </span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="icon-chevron-down text-2xl text-[var(--text-secondary)]"></div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('HeroSection component error:', error);
    return null;
  }
}