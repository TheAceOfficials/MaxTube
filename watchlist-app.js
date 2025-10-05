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

function WatchlistApp() {
  try {
    const [watchlist, setWatchlist] = React.useState([]);
    const [user, setUser] = React.useState(null);

    React.useEffect(() => {
      setUser(AuthService.getUserDisplay());
      setWatchlist(StorageService.getWatchlist());
    }, []);

    const removeFromWatchlist = (videoId) => {
      StorageService.removeFromWatchlist(videoId);
      setWatchlist(StorageService.getWatchlist());
    };

    return (
      <div className="min-h-screen gradient-bg" data-name="watchlist-app" data-file="watchlist-app.js">
        <Header />
        
        <main className="pt-20 pb-12">
          <div className="container mx-auto px-4 md:px-8 lg:px-12">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                {user?.isGuest ? 'Your Watchlist' : `${user?.name}'s Watchlist`}
              </h1>
              <p className="text-[var(--text-secondary)]">
                {watchlist.length} videos saved
              </p>
            </div>

            <WatchlistGrid 
              videos={watchlist} 
              onRemove={removeFromWatchlist}
            />
          </div>
        </main>
        
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('WatchlistApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <WatchlistApp />
  </ErrorBoundary>
);