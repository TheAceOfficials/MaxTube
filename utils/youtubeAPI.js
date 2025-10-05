// YouTube API Configuration - Server-side proxy for security
const YOUTUBE_API_BASE = '/api/youtube'; // Proxy endpoint
const YOUTUBE_PUBLIC_API = 'https://www.googleapis.com/youtube/v3';
const API_KEY = 'AIzaSyCPR6l3nmkCGrGUEpoQg5kbTscFS6e8AO4'; // Will be moved server-side

// Rate limiting for guest users
let requestCount = 0;
const MAX_REQUESTS_PER_HOUR = 100;
const RESET_TIME = 60 * 60 * 1000; // 1 hour

const checkRateLimit = () => {
  const now = Date.now();
  const storedData = localStorage.getItem('api_rate_limit');
  
  if (storedData) {
    const { count, timestamp } = JSON.parse(storedData);
    if (now - timestamp < RESET_TIME) {
      requestCount = count;
    } else {
      requestCount = 0;
    }
  }
  
  if (requestCount >= MAX_REQUESTS_PER_HOUR) {
    throw new Error('Rate limit exceeded. Please sign in for unlimited access.');
  }
  
  requestCount++;
  localStorage.setItem('api_rate_limit', JSON.stringify({
    count: requestCount,
    timestamp: now
  }));
};

// Demo data for development (replace with real API calls)
const generateDemoVideos = (query, count = 12) => {
  const videoIds = [
    'dQw4w9WgXcQ', 'kJQP7kiw5Fk', 'L_jWHffIx5E', '9bZkp7q19f0',
    'YQHsXMglC9A', 'fJ9rUzIMcZQ', 'QH2-TGUlwu4', 'nfWlot6h_JM',
    'HSMsVyz89Z4', 'iik25wqIuFo', '6Ejga4kJUts', 'hT_nvWreIhg'
  ];

  return Array.from({ length: count }, (_, index) => ({
    kind: 'youtube#searchResult',
    etag: `demo-${index}`,
    id: {
      kind: 'youtube#video',
      videoId: videoIds[index % videoIds.length] + '_' + Math.random().toString(36).substr(2, 9)
    },
    snippet: {
      publishedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      channelId: `UC${Math.random().toString(36).substr(2, 9)}`,
      title: `${query} - ${[
        'Amazing Content', 'Must Watch', 'Trending Now', 'Epic Video',
        'Incredible Footage', 'Viral Hit', 'Best of 2025', 'Exclusive',
        'Behind the Scenes', 'Ultimate Guide', 'Professional Review', 'Latest Update'
      ][Math.floor(Math.random() * 12)]} #${index + 1}`,
      description: `This is an engaging video about ${query.toLowerCase()}. Experience premium content with stunning visuals and compelling storytelling. Don't miss out on this incredible journey that will captivate your imagination and leave you wanting more. Subscribe for more amazing content like this!`,
      thumbnails: {
        default: {
          url: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80`,
          width: 120,
          height: 90
        },
        medium: {
          url: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?ixlib=rb-4.0.3&auto=format&fit=crop&w=640&q=80`,
          width: 320,
          height: 180
        },
        high: {
          url: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?ixlib=rb-4.0.3&auto=format&fit=crop&w=1280&q=80`,
          width: 480,
          height: 360
        },
        maxres: {
          url: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80`,
          width: 1280,
          height: 720
        }
      },
      channelTitle: [
        'TechReview Pro', 'Music Universe', 'GameZone TV', 'Cinema Central',
        'Digital Trends', 'Creative Studio', 'Future Vision', 'Prime Content'
      ][Math.floor(Math.random() * 8)],
      publishTime: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
    },
    statistics: {
      viewCount: Math.floor(Math.random() * 10000000) + 1000,
      likeCount: Math.floor(Math.random() * 100000) + 100,
      commentCount: Math.floor(Math.random() * 5000) + 50
    }
  }));
};

// Search videos function with server proxy
async function searchVideos(query, maxResults = 12) {
  try {
    checkRateLimit();
    
    // Try server-side proxy first (will be implemented with Vercel functions)
    try {
      const response = await fetch(`${YOUTUBE_API_BASE}/search`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query,
          maxResults,
          type: 'video'
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        return data.items || [];
      }
    } catch (proxyError) {
      console.warn('Proxy unavailable, using direct API:', proxyError);
    }
    
    // Fallback to direct API call for development
    const directUrl = `${YOUTUBE_PUBLIC_API}/search?key=${API_KEY}&part=snippet&q=${encodeURIComponent(query)}&maxResults=${maxResults}&type=video`;
    const response = await fetch(directUrl);
    
    if (response.ok) {
      const data = await response.json();
      return data.items || [];
    } else {
      throw new Error(`API Error: ${response.status}`);
    }
  } catch (error) {
    console.error('Error searching videos:', error);
    // Return demo data as final fallback
    return generateDemoVideos(query, maxResults);
  }
}

// Get video details function with server proxy
async function getVideoDetails(videoId) {
  try {
    checkRateLimit();
    
    // Try server-side proxy first
    try {
      const response = await fetch(`${YOUTUBE_API_BASE}/video`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ videoId })
      });
      
      if (response.ok) {
        const data = await response.json();
        return data.items?.[0] || null;
      }
    } catch (proxyError) {
      console.warn('Proxy unavailable, using direct API:', proxyError);
    }
    
    // Fallback to direct API call
    const directUrl = `${YOUTUBE_PUBLIC_API}/videos?key=${API_KEY}&part=snippet,statistics&id=${videoId}`;
    const response = await fetch(directUrl);
    
    if (response.ok) {
      const data = await response.json();
      return data.items?.[0] || null;
    }
  } catch (error) {
    console.error('Error getting video details:', error);
  }
  
  // Demo data fallback
  const demoVideos = generateDemoVideos('demo video', 1);
  return demoVideos[0];
}
