function WatchlistGrid({ videos, onRemove }) {
  try {
    if (!videos || videos.length === 0) {
      return (
        <div className="text-center py-20" data-name="empty-watchlist" data-file="components/WatchlistGrid.js">
          <div className="w-24 h-24 rounded-full bg-[var(--glass-bg)] flex items-center justify-center mx-auto mb-6">
            <div className="icon-bookmark text-3xl text-[var(--text-secondary)]"></div>
          </div>
          <h2 className="text-xl font-semibold mb-2">No saved videos yet</h2>
          <p className="text-[var(--text-secondary)] mb-6">
            Start browsing and save videos you want to watch later
          </p>
          <button 
            onClick={() => window.location.href = 'index.html'}
            className="btn-primary"
          >
            Discover Videos
          </button>
        </div>
      );
    }

    const watchVideo = (videoId) => {
      window.location.href = `watch.html?v=${videoId}`;
    };

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-name="watchlist-grid" data-file="components/WatchlistGrid.js">
        {videos.map((video, index) => {
          const progress = StorageService.getProgress(video.id.videoId);
          const progressPercent = progress ? (progress.progress * 100) : 0;

          return (
            <div key={`watchlist-${index}`} className="video-card group relative">
              <div className="relative" onClick={() => watchVideo(video.id.videoId)}>
                <img 
                  src={video.snippet.thumbnails.high.url}
                  alt={video.snippet.title}
                  className="w-full h-48 object-cover"
                />
                
                {/* Progress Bar */}
                {progressPercent > 0 && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-600">
                    <div 
                      className="h-full bg-[var(--primary-color)]"
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 rounded-full bg-white bg-opacity-90 flex items-center justify-center">
                    <div className="icon-play text-2xl text-black ml-1"></div>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(video.id.videoId);
                  }}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  title="Remove from watchlist"
                >
                  <div className="icon-x text-sm text-white"></div>
                </button>
              </div>
              
              <div className="p-4">
                <h3 className="font-semibold text-[var(--text-primary)] mb-2 line-clamp-2 leading-tight">
                  {video.snippet.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mb-2">
                  {video.snippet.channelTitle}
                </p>
                <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                  <span>Added {new Date(video.addedAt).toLocaleDateString()}</span>
                  {progressPercent > 0 && (
                    <span>{Math.round(progressPercent)}% watched</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  } catch (error) {
    console.error('WatchlistGrid component error:', error);
    return null;
  }
}