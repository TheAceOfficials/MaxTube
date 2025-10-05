// Authentication utilities
const AuthService = {
  currentUser: null,
  isAuthenticated: false,

  // Initialize auth state
  init() {
    try {
      const userData = localStorage.getItem('maxtube_user');
      if (userData) {
        this.currentUser = JSON.parse(userData);
        this.isAuthenticated = true;
      }
    } catch (error) {
      console.error('Error initializing auth:', error);
      this.signOut();
    }
  },

  // Guest session management
  createGuestSession() {
    const guestId = 'guest_' + Math.random().toString(36).substr(2, 9);
    const session = {
      id: guestId,
      type: 'guest',
      createdAt: new Date().toISOString()
    };
    
    try {
      localStorage.setItem('maxtube_guest_session', JSON.stringify(session));
      return session;
    } catch (error) {
      console.error('Error creating guest session:', error);
      return null;
    }
  },

  getGuestSession() {
    try {
      const data = localStorage.getItem('maxtube_guest_session');
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting guest session:', error);
      return null;
    }
  },

  // Mock authentication (replace with NextAuth)
  async signInWithGoogle() {
    try {
      // This would be replaced with actual NextAuth Google OAuth
      const mockUser = {
        id: 'user_' + Math.random().toString(36).substr(2, 9),
        name: 'Demo User',
        email: 'demo@maxtube.com',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
        provider: 'google',
        signedInAt: new Date().toISOString()
      };

      this.currentUser = mockUser;
      this.isAuthenticated = true;
      localStorage.setItem('maxtube_user', JSON.stringify(mockUser));

      // Prompt to merge guest data
      await this.promptDataMerge();
      
      return mockUser;
    } catch (error) {
      console.error('Error signing in with Google:', error);
      throw error;
    }
  },

  async signInWithEmail(email, password) {
    try {
      // Mock email authentication
      const mockUser = {
        id: 'user_' + email.replace('@', '_').replace('.', '_'),
        name: email.split('@')[0],
        email: email,
        avatar: null,
        provider: 'email',
        signedInAt: new Date().toISOString()
      };

      this.currentUser = mockUser;
      this.isAuthenticated = true;
      localStorage.setItem('maxtube_user', JSON.stringify(mockUser));

      await this.promptDataMerge();
      
      return mockUser;
    } catch (error) {
      console.error('Error signing in with email:', error);
      throw error;
    }
  },

  // Data migration prompt
  async promptDataMerge() {
    const guestData = StorageService.exportGuestData();
    
    if (guestData && (guestData.watchlist.length > 0 || Object.keys(guestData.progress).length > 0)) {
      const shouldMerge = window.confirm(
        `You have ${guestData.watchlist.length} videos in your watchlist and viewing progress. Would you like to save this data to your account?`
      );

      if (shouldMerge) {
        await this.mergeGuestData(guestData);
        StorageService.clearGuestData();
      }
    }
  },

  // Merge guest data into user account
  async mergeGuestData(guestData) {
    try {
      // In production, this would sync with Supabase
      console.log('Merging guest data:', guestData);
      
      // For now, keep the data in localStorage with user context
      localStorage.setItem(`maxtube_user_${this.currentUser.id}_data`, JSON.stringify(guestData));
      
      return true;
    } catch (error) {
      console.error('Error merging guest data:', error);
      return false;
    }
  },

  signOut() {
    this.currentUser = null;
    this.isAuthenticated = false;
    localStorage.removeItem('maxtube_user');
    localStorage.removeItem('maxtube_guest_session');
    
    // Keep guest data but create new session
    this.createGuestSession();
  },

  // Get user display info
  getUserDisplay() {
    if (this.isAuthenticated && this.currentUser) {
      return {
        name: this.currentUser.name,
        avatar: this.currentUser.avatar,
        email: this.currentUser.email,
        isGuest: false
      };
    }
    
    return {
      name: 'Guest User',
      avatar: null,
      email: null,
      isGuest: true
    };
  }
};

// Initialize auth service
AuthService.init();