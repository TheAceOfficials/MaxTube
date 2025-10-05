// Vercel serverless function for YouTube video details API proxy
const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY || 'AIzaSyCPR6l3nmkCGrGUEpoQg5kbTscFS6e8AO4';
const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3';

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { videoId } = req.body;

    if (!videoId) {
      return res.status(400).json({ error: 'Video ID is required' });
    }

    // Make request to YouTube API for video details
    const url = `${YOUTUBE_API_BASE}/videos?key=${YOUTUBE_API_KEY}&part=snippet,statistics&id=${videoId}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`YouTube API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Return the video details
    res.status(200).json(data);
  } catch (error) {
    console.error('YouTube video API error:', error);
    res.status(500).json({ 
      error: 'Failed to get video details',
      message: error.message 
    });
  }
}