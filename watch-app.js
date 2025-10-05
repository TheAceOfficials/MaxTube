class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center gradient-bg">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function WatchApp() {
  try {
    const [videoData, setVideoData] = React.useState(null);
    const [relatedVideos, setRelatedVideos] = React.useState([]);
    const [ambientMode, setAmbientMode] = React.useState(false);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      loadVideoData();
    }, []);

    const loadVideoData = async () => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const videoId = urlParams.get('v');
        
        if (!videoId) {
          window.location.href = 'index.html';
          return;
        }

        const video = await getVideoDetails(videoId);
        const related = await searchVideos('trending videos 2025', 8);
        
        setVideoData(video);
        setRelatedVideos(related);
      } catch (error) {
        console.error('Error loading video data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (loading) {
      return (
        <div className="min-h-screen gradient-bg flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[var(--primary-color)] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-[var(--text-secondary)] text-lg">Loading video...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen gradient-bg" data-name="watch-app" data-file="watch-app.js">
        {ambientMode && videoData && (
          <div className="ambient-bg">
            <img 
              src={videoData.snippet.thumbnails.maxres?.url || videoData.snippet.thumbnails.high.url}
              alt="Ambient background"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        <Header />
        
        <main className="pt-20 pb-12">
          <div className="container mx-auto px-4 md:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <VideoPlayer 
                  videoData={videoData} 
                  ambientMode={ambientMode}
                  onAmbientToggle={setAmbientMode}
                />
                <VideoInfo videoData={videoData} />
              </div>
              
              <div className="lg:col-span-1">
                <RelatedVideos videos={relatedVideos} />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  } catch (error) {
    console.error('WatchApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <WatchApp />
  </ErrorBoundary>
);