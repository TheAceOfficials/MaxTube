function Header() {
  try {
    const [isScrolled, setIsScrolled] = React.useState(false);
    const [user, setUser] = React.useState(null);
    const [showAuthModal, setShowAuthModal] = React.useState(false);
    const [showProfileMenu, setShowProfileMenu] = React.useState(false);

    React.useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 50);
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    React.useEffect(() => {
      setUser(AuthService.getUserDisplay());
    }, []);

    const handleSignIn = async (method) => {
      try {
        if (method === 'google') {
          await AuthService.signInWithGoogle();
        }
        setUser(AuthService.getUserDisplay());
        setShowAuthModal(false);
      } catch (error) {
        alert('Sign in failed. Please try again.');
      }
    };

    const handleSignOut = () => {
      AuthService.signOut();
      setUser(AuthService.getUserDisplay());
      setShowProfileMenu(false);
    };

    const navigateToSection = (sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = `index.html#${sectionId}`;
      }
    };

    return (
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glass-card backdrop-blur-strong' : 'bg-transparent'
        }`}
        data-name="header" 
        data-file="components/Header.js"
      >
        <nav className="container mx-auto px-4 md:px-8 lg:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-2xl font-bold text-shadow">MaxTube</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => navigateToSection('home')}
              className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition-colors duration-200"
            >
              Home
            </button>
            <button 
              onClick={() => window.location.href = 'watch.html'}
              className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors duration-200"
            >
              Trending
            </button>
            <button 
              onClick={() => window.location.href = 'watchlist.html'}
              className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors duration-200"
            >
              Watchlist
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search videos..."
                className="bg-[var(--glass-bg)] backdrop-blur-md border border-[var(--glass-border)] rounded-full px-4 py-2 pl-10 text-sm focus:outline-none focus:border-[var(--primary-color)] transition-colors duration-200"
              />
              <div className="icon-search absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--text-secondary)] text-sm"></div>
            </div>
            
            {user?.isGuest && (
              <button 
                onClick={() => setShowAuthModal(true)}
                className="hidden md:flex items-center space-x-2 glass-card px-3 py-2 text-sm hover:bg-[var(--glass-border)] transition-colors duration-200"
              >
                <div className="icon-user text-sm text-[var(--secondary-color)]"></div>
                <span className="text-[var(--secondary-color)]">Sign in to save</span>
              </button>
            )}
            
            <div className="relative">
              <button 
                onClick={() => user?.isGuest ? setShowAuthModal(true) : setShowProfileMenu(!showProfileMenu)}
                className="w-9 h-9 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] flex items-center justify-center hover:border-[var(--primary-color)] transition-colors duration-200"
              >
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                ) : (
                  <div className="icon-user text-sm text-[var(--text-secondary)]"></div>
                )}
              </button>

              {showProfileMenu && !user?.isGuest && (
                <div className="absolute right-0 top-12 glass-card p-4 min-w-48 z-50">
                  <div className="text-sm mb-3">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-[var(--text-secondary)]">{user.email}</p>
                  </div>
                  <div className="space-y-2 text-sm">
                    <button className="w-full text-left px-2 py-1 hover:bg-[var(--glass-border)] rounded">Settings</button>
                    <button className="w-full text-left px-2 py-1 hover:bg-[var(--glass-border)] rounded">My Watchlist</button>
                    <hr className="border-[var(--glass-border)] my-2" />
                    <button 
                      onClick={handleSignOut}
                      className="w-full text-left px-2 py-1 hover:bg-[var(--glass-border)] rounded text-red-400"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Auth Modal */}
          {showAuthModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setShowAuthModal(false)}>
              <div className="glass-card p-8 max-w-md w-full mx-4" onClick={e => e.stopPropagation()}>
                <h2 className="text-2xl font-bold mb-4 text-center">Sign in to MaxTube</h2>
                <p className="text-[var(--text-secondary)] text-center mb-6">
                  Save your watchlist and continue watching across all devices
                </p>
                
                <div className="space-y-3">
                  <button 
                    onClick={() => handleSignIn('google')}
                    className="w-full btn-primary flex items-center justify-center space-x-3"
                  >
                    <div className="icon-chrome text-xl"></div>
                    <span>Continue with Google</span>
                  </button>
                  
                  <div className="text-center text-sm text-[var(--text-secondary)]">
                    or
                  </div>
                  
                  <button 
                    onClick={() => setShowAuthModal(false)}
                    className="w-full glass-card px-4 py-3 hover:bg-[var(--glass-border)] transition-colors duration-200"
                  >
                    Continue as Guest
                  </button>
                </div>
                
                <p className="text-xs text-[var(--text-secondary)] text-center mt-4">
                  By signing in, you agree to our Terms of Service and Privacy Policy
                </p>
              </div>
            </div>
          )}
        </nav>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}