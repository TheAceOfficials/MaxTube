function Footer() {
  try {
    return (
      <footer className="bg-[var(--bg-darker)] border-t border-[var(--glass-border)] py-12" data-name="footer" data-file="components/Footer.js">
        <div className="container mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] flex items-center justify-center">
                  <span className="text-white font-bold">M</span>
                </div>
                <span className="text-xl font-bold">MaxTube</span>
              </div>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                Premium video discovery platform powered by YouTube Data API. 
                Experience your favorite content with a cinematic interface.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[var(--text-primary)] mb-4">Explore</h3>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li><a href="index.html" className="hover:text-[var(--primary-color)] transition-colors duration-200">Home</a></li>
                <li><a href="watch.html" className="hover:text-[var(--primary-color)] transition-colors duration-200">Trending</a></li>
                <li><a href="watchlist.html" className="hover:text-[var(--primary-color)] transition-colors duration-200">Watchlist</a></li>
                <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors duration-200">Categories</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[var(--text-primary)] mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors duration-200">Help Center</a></li>
                <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors duration-200">Contact Us</a></li>
                <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors duration-200">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors duration-200">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[var(--text-primary)] mb-4">Connect</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] flex items-center justify-center hover:border-[var(--primary-color)] transition-colors duration-200">
                  <div className="icon-twitter text-base text-[var(--text-secondary)]"></div>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] flex items-center justify-center hover:border-[var(--primary-color)] transition-colors duration-200">
                  <div className="icon-youtube text-base text-[var(--text-secondary)]"></div>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] flex items-center justify-center hover:border-[var(--primary-color)] transition-colors duration-200">
                  <div className="icon-instagram text-base text-[var(--text-secondary)]"></div>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--glass-border)] pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-sm text-[var(--text-secondary)] text-center md:text-left">
                © 2025 MaxTube. All rights reserved. Powered by YouTube Data API. 
                All content belongs to original creators.
              </p>
              <div className="flex items-center space-x-6 text-sm text-[var(--text-secondary)]">
                <span>Made with ❤️ for video enthusiasts</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}