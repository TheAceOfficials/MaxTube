function RelatedVideos({ videos }) {
  try {
    const watchVideo = (videoId) => {
      window.location.href = `watch.html?v=${videoId}`;
    };

    if (!videos || videos.length === 0) {
      return (
        <div className="space-y-4" data-name="related-empty" data-file="components/RelatedVideos.js">
          <h3 className="text-xl font-bold">Related Videos</h3>
          <p className="text-[var(--text-secondary)]">No related videos available.</p>
        </div>
      );
    }

    return (
      <div className="space-y-4" data-name="related-videos" data-file="components/RelatedVideos.js">
        <h3 className="text-xl font-bold">Related Videos</h3>
        
        <div className="space-y-4">
          {videos.map((video, index) => (
            <div
              key={`related-${index}`}
              className="flex space-x-3 cursor-pointer group hover:bg-[var(--glass-bg)] p-2 rounded-lg transition-colors duration-200"
              onClick={() => watchVideo(video.id.videoId)}
            >
              <div className="relative flex-shrink-0">
                <img
                  src={video.snippet.thumbnails.medium.url}
                  alt={video.snippet.title}
                  className="w-40 h-24 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition-opacity duration-200 rounded-lg"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div className="w-8 h-8 rounded-full bg-white bg-opacity-90 flex items-center justify-center">
                    <div className="icon-play text-sm text-black ml-0.5"></div>
                  </div>
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm leading-tight mb-1 line-clamp-2 group-hover:text-[var(--primary-color)] transition-colors duration-200">
                  {video.snippet.title}
                </h4>
                <p className="text-xs text-[var(--text-secondary)] mb-1">
                  {video.snippet.channelTitle}
                </p>
                <div className="flex items-center space-x-2 text-xs text-[var(--text-secondary)]">
                  <span>{Math.floor(Math.random() * 1000)}K views</span>
                  <span>•</span>
                  <span>{Math.floor(Math.random() * 30) + 1} days ago</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('RelatedVideos component error:', error);
    return null;
  }
}