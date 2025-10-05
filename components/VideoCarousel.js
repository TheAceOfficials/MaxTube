function VideoCarousel({ title, videos, category }) {
  try {
    const scrollRef = React.useRef(null);

    const scrollLeft = () => {
      if (scrollRef.current) {
        scrollRef.current.scrollBy({ left: -400, behavior: 'smooth' });
      }
    };

    const scrollRight = () => {
      if (scrollRef.current) {
        scrollRef.current.scrollBy({ left: 400, behavior: 'smooth' });
      }
    };

    const watchVideo = (videoId) => {
      window.location.href = `watch.html?v=${videoId}`;
    };

    if (!videos || videos.length === 0) {
      return (
        <div className="py-8" data-name="carousel-empty" data-file="components/VideoCarousel.js">
          <h2 className="text-2xl font-bold mb-6">{title}</h2>
          <div className="text-center text-[var(--text-secondary)]">
            <p>No videos available for this category.</p>
          </div>
        </div>
      );
    }

    return (
      <div className="relative py-8" data-name="video-carousel" data-file="components/VideoCarousel.js">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-shadow">{title}</h2>
          <div className="flex space-x-2">
            <button 
              onClick={scrollLeft}
              className="w-10 h-10 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] flex items-center justify-center hover:border-[var(--primary-color)] transition-colors duration-200"
            >
              <div className="icon-chevron-left text-base text-[var(--text-secondary)]"></div>
            </button>
            <button 
              onClick={scrollRight}
              className="w-10 h-10 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] flex items-center justify-center hover:border-[var(--primary-color)] transition-colors duration-200"
            >
              <div className="icon-chevron-right text-base text-[var(--text-secondary)]"></div>
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {videos.map((video, index) => (
            <div 
              key={`${category}-${index}`}
              className="flex-shrink-0 w-80 video-card group"
              onClick={() => watchVideo(video.id.videoId)}
            >
              <div className="relative">
                <img 
                  src={video.snippet.thumbnails.high.url}
                  alt={video.snippet.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 rounded-full bg-white bg-opacity-90 flex items-center justify-center">
                    <div className="icon-play text-2xl text-black ml-1"></div>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-semibold text-[var(--text-primary)] mb-2 line-clamp-2 leading-tight">
                  {video.snippet.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mb-2">
                  {video.snippet.channelTitle}
                </p>
                <div className="flex items-center space-x-4 text-xs text-[var(--text-secondary)]">
                  <span className="flex items-center space-x-1">
                    <div className="icon-eye text-sm"></div>
                    <span>{Math.floor(Math.random() * 1000)}K views</span>
                  </span>
                  <span>{new Date(video.snippet.publishedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('VideoCarousel component error:', error);
    return null;
  }
}