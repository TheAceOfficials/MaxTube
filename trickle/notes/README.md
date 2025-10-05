# MaxTube - Premium Video Discovery Platform

## Overview

MaxTube is a YouTube-powered video discovery platform with a premium cinematic UI inspired by Apple TV+, Netflix, and HBO Max. It provides a beautiful interface for browsing and watching YouTube content with features like ambient mode, glassmorphism design, and smooth animations.

## Features

### 🎨 Cinematic UI Design
- Dark theme with purple-blue gradient accents
- Glassmorphism effects for navigation and overlays
- Apple TV-style clean interface
- Smooth hover animations and transitions
- Responsive design for desktop, tablet, and mobile

### 📺 Video Experience
- YouTube iframe player integration
- Ambient Mode with background blur and glow effects
- Related videos sidebar
- Video information display with channel details
- Like, save, and share functionality

### 🏠 Homepage Features
- Hero section with featured video
- Horizontal carousels by category (Trending, Music, Gaming, Tech, Movies)
- Hover effects that enlarge thumbnails
- Smooth scrolling navigation

## Technical Stack

- **Frontend**: React 18, TailwindCSS, Lucide Icons
- **Styling**: Custom CSS variables for theming
- **API**: YouTube Data API v3 integration (demo mode included)
- **Architecture**: Multi-page application (MPA) with separate HTML files

## File Structure

```
├── index.html              # Homepage
├── watch.html              # Video watch page  
├── watchlist.html          # Saved videos page
├── app.js                  # Homepage main app
├── watch-app.js            # Watch page main app
├── watchlist-app.js        # Watchlist page main app
├── components/
│   ├── Header.js           # Navigation with auth UI
│   ├── HeroSection.js      # Homepage hero banner
│   ├── VideoCarousel.js    # Horizontal video scrolling
│   ├── VideoPlayer.js      # YouTube iframe player
│   ├── VideoInfo.js        # Video details and actions
│   ├── RelatedVideos.js    # Related videos sidebar
│   ├── WatchlistGrid.js    # Saved videos grid
│   └── Footer.js           # Site footer
├── utils/
│   ├── youtubeAPI.js       # YouTube API integration
│   ├── storage.js          # localStorage utilities
│   └── auth.js             # Authentication service
├── api/
│   └── youtube/
│       ├── search.js       # Vercel function for search
│       └── video.js        # Vercel function for video details
├── vercel.json             # Vercel deployment config
└── package.json            # Dependencies and scripts
```

## Setup Instructions

### 1. YouTube API Configuration

1. Get a YouTube Data API v3 key from [Google Cloud Console](https://console.cloud.google.com/)
2. Create a `.env` file based on `.env.example`
3. Add your API key: `YOUTUBE_API_KEY=your_actual_api_key_here`
4. The API is secured server-side via Vercel functions

### 2. Authentication Features

**Guest Mode (Default)**
- Browse and watch videos without signing in
- Save watchlist, theme, and progress in browser localStorage
- Rate-limited API access (100 requests/hour)
- Unobtrusive "Sign in to save across devices" prompts

**Authenticated Users**
- Google OAuth sign-in (demo mode)
- Cross-device data synchronization
- Unlimited API access
- Data migration from guest mode on sign-in

### 3. Deployment Options

**Vercel (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Set up environment variables
vercel env add YOUTUBE_API_KEY

# Deploy
vercel --prod
```

**Local Development**
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 4. Features Overview

**Guest Mode**
- Instant access without sign-in
- localStorage for watchlist and preferences
- Rate-limited YouTube API access
- Progress tracking per device

**Authentication System**
- Optional Google OAuth integration
- Data migration from guest to authenticated
- Cross-device synchronization ready
- Secure API proxy via Vercel functions

### 5. Customization

**Theme Colors**
Edit CSS variables in `index.html` and `watch.html`:
```css
:root {
    --primary-color: #6366f1;    /* Main brand color */
    --secondary-color: #8b5cf6;  /* Secondary brand color */
    --accent-color: #a855f7;     /* Accent highlights */
}
```

**Branding**
- Replace "MaxTube" with your brand name
- Update the gradient "M" logo in header components
- Modify meta tags for SEO

## Legal Compliance

⚠️ **Important**: MaxTube is designed to be fully compliant with YouTube's terms of service:

- All video playback uses official YouTube iframe embeds
- No modification or removal of YouTube ads
- No hosting or caching of video content
- All content belongs to original creators
- Powered by YouTube Data API disclaimer included

## Development Notes

- Currently uses demo data for development
- Replace demo functions with real YouTube API calls for production
- Monitor API quota usage to prevent overages
- Implement rate limiting for production use

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

This project is provided as-is for educational and development purposes. Ensure compliance with YouTube's Terms of Service and API policies when deploying to production.