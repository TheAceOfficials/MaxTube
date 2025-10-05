function VideoInfo({ videoData }) {
  try {
    if (!videoData) return null;

    const [liked, setLiked] = React.useState(false);
    const [saved, setSaved] = React.useState(false);

    React.useEffect(() => {
      if (videoData) {
        setSaved(StorageService.isInWatchlist(videoData.id.videoId));
      }
    }, [videoData]);

    const handleSave = () => {
      if (saved) {
        StorageService.removeFromWatchlist(videoData.id.videoId);
        setSaved(false);
      } else {
        StorageService.addToWatchlist(videoData);
        setSaved(true);
      }
    };

    return (
      <div className="space-y-6" data-name="video-info" data-file="components/VideoInfo.js">
        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-bold leading-tight">
          {videoData.snippet.title}
        </h1>

        {/* Channel Info & Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] flex items-center justify-center">
              <span className="text-white font-bold text-lg">
                {videoData.snippet.channelTitle.charAt(0)}
              </span>
            </div>
            <div>
              <h2 className="font-semibold text-lg">{videoData.snippet.channelTitle}</h2>
              <p className="text-sm text-[var(--text-secondary)]">
                {Math.floor(Math.random() * 1000)}K subscribers
              </p>
            </div>
            <button className="btn-primary px-6 py-2 text-sm">Subscribe</button>
          </div>

          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setLiked(!liked)}
              className={`glass-card px-4 py-2 flex items-center space-x-2 hover:bg-[var(--glass-border)] transition-colors duration-200 ${
                liked ? 'bg-[var(--primary-color)] bg-opacity-20' : ''
              }`}
            >
              <div className={`icon-thumbs-up text-base ${liked ? 'text-[var(--primary-color)]' : 'text-white'}`}></div>
              <span className="text-sm">{parseInt(videoData.statistics?.likeCount || 0).toLocaleString()}</span>
            </button>
            
            <button 
              onClick={handleSave}
              className={`glass-card px-4 py-2 flex items-center space-x-2 hover:bg-[var(--glass-border)] transition-colors duration-200 ${
                saved ? 'bg-[var(--primary-color)] bg-opacity-20' : ''
              }`}
            >
              <div className={`icon-bookmark text-base ${saved ? 'text-[var(--primary-color)]' : 'text-white'}`}></div>
              <span className="text-sm">{saved ? 'Saved' : 'Save'}</span>
            </button>
            
            <button className="glass-card px-4 py-2 flex items-center space-x-2 hover:bg-[var(--glass-border)] transition-colors duration-200">
              <div className="icon-share text-base text-white"></div>
              <span className="text-sm">Share</span>
            </button>
          </div>
        </div>

        {/* Video Stats */}
        <div className="flex items-center space-x-6 text-sm text-[var(--text-secondary)]">
          <span className="flex items-center space-x-2">
            <div className="icon-eye text-base"></div>
            <span>{parseInt(videoData.statistics?.viewCount || 0).toLocaleString()} views</span>
          </span>
          <span className="flex items-center space-x-2">
            <div className="icon-calendar text-base"></div>
            <span>{new Date(videoData.snippet.publishedAt).toLocaleDateString()}</span>
          </span>
          <span className="flex items-center space-x-2">
            <div className="icon-message-circle text-base"></div>
            <span>{parseInt(videoData.statistics?.commentCount || 0).toLocaleString()} comments</span>
          </span>
        </div>

        {/* Description */}
        <div className="glass-card p-6">
          <h3 className="font-semibold mb-3">Description</h3>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            {videoData.snippet.description}
          </p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('VideoInfo component error:', error);
    return null;
  }
}