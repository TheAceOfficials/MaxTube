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
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-black"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  try {
    const [videos, setVideos] = React.useState({
      trending: [],
      music: [],
      gaming: [],
      tech: [],
      movies: []
    });
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      loadInitialVideos();
    }, []);

    const loadInitialVideos = async () => {
      try {
        setLoading(true);
        const categories = [
          { key: 'trending', query: 'trending videos 2025' },
          { key: 'music', query: 'music videos 2025' },
          { key: 'gaming', query: 'gaming videos 2025' },
          { key: 'tech', query: 'tech reviews 2025' },
          { key: 'movies', query: 'movie trailers 2025' }
        ];

        const videoData = {};
        for (const category of categories) {
          const categoryVideos = await searchVideos(category.query, 12);
          videoData[category.key] = categoryVideos;
        }
        
        setVideos(videoData);
      } catch (error) {
        console.error('Error loading videos:', error);
      } finally {
        setLoading(false);
      }
    };

    if (loading) {
      return (
        <div className="min-h-screen gradient-bg flex items-center justify-center" data-name="loading" data-file="app.js">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[var(--primary-color)] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-[var(--text-secondary)] text-lg">Loading MaxTube...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen gradient-bg" data-name="app" data-file="app.js">
        <Header />
        <main>
          <HeroSection heroVideo={videos.trending[0]} />
          <div className="px-4 md:px-8 lg:px-12 space-y-12 pb-20">
            <VideoCarousel 
              title="Trending Now" 
              videos={videos.trending} 
              category="trending"
            />
            <VideoCarousel 
              title="Music" 
              videos={videos.music} 
              category="music"
            />
            <VideoCarousel 
              title="Gaming" 
              videos={videos.gaming} 
              category="gaming"
            />
            <VideoCarousel 
              title="Technology" 
              videos={videos.tech} 
              category="tech"
            />
            <VideoCarousel 
              title="Movies & Trailers" 
              videos={videos.movies} 
              category="movies"
            />
          </div>
        </main>
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);