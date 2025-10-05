// Local Storage utilities for guest mode
const STORAGE_KEYS = {
  WATCHLIST: 'maxtube_watchlist',
  PROGRESS: 'maxtube_progress',
  THEME: 'maxtube_theme',
  AMBIENT_MODE: 'maxtube_ambient_mode',
  USER_PREFERENCES: 'maxtube_preferences'
};

// Watchlist management
const StorageService = {
  // Watchlist operations
  getWatchlist() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.WATCHLIST);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting watchlist:', error);
      return [];
    }
  },

  addToWatchlist(video) {
    try {
      const watchlist = this.getWatchlist();
      const exists = watchlist.find(item => item.id.videoId === video.id.videoId);
      
      if (!exists) {
        watchlist.push({
          ...video,
          addedAt: new Date().toISOString()
        });
        localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(watchlist));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error adding to watchlist:', error);
      return false;
    }
  },

  removeFromWatchlist(videoId) {
    try {
      const watchlist = this.getWatchlist();
      const filtered = watchlist.filter(item => item.id.videoId !== videoId);
      localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error removing from watchlist:', error);
      return false;
    }
  },

  isInWatchlist(videoId) {
    const watchlist = this.getWatchlist();
    return watchlist.some(item => item.id.videoId === videoId);
  },

  // Progress tracking
  saveProgress(videoId, progress) {
    try {
      const allProgress = this.getProgress();
      allProgress[videoId] = {
        progress,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(allProgress));
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  },

  getProgress(videoId = null) {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
      const allProgress = data ? JSON.parse(data) : {};
      return videoId ? allProgress[videoId] : allProgress;
    } catch (error) {
      console.error('Error getting progress:', error);
      return videoId ? null : {};
    }
  },

  // Theme and preferences
  setTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (error) {
      console.error('Error setting theme:', error);
    }
  },

  getTheme() {
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
    } catch (error) {
      console.error('Error getting theme:', error);
      return 'dark';
    }
  },

  setAmbientMode(enabled) {
    try {
      localStorage.setItem(STORAGE_KEYS.AMBIENT_MODE, enabled.toString());
    } catch (error) {
      console.error('Error setting ambient mode:', error);
    }
  },

  getAmbientMode() {
    try {
      const value = localStorage.getItem(STORAGE_KEYS.AMBIENT_MODE);
      return value === 'true';
    } catch (error) {
      console.error('Error getting ambient mode:', error);
      return false;
    }
  },

  // Export all data for account migration
  exportGuestData() {
    try {
      return {
        watchlist: this.getWatchlist(),
        progress: this.getProgress(),
        theme: this.getTheme(),
        ambientMode: this.getAmbientMode(),
        exportedAt: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error exporting guest data:', error);
      return null;
    }
  },

  // Clear all local data
  clearGuestData() {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.error('Error clearing guest data:', error);
    }
  }
};