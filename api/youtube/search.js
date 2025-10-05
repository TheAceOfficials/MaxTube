// Vercel serverless function for YouTube API search proxy
const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY || 'AIzaSyCPR6l3nmkCGrGUEpoQg5kbTscFS6e8AO4';
const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3';

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { query, maxResults = 12, type = 'video' } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }

    // Make request to YouTube API
    const url = `${YOUTUBE_API_BASE}/search?key=${YOUTUBE_API_KEY}&part=snippet&q=${encodeURIComponent(query)}&maxResults=${maxResults}&type=${type}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`YouTube API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Return the search results
    res.status(200).json(data);
  } catch (error) {
    console.error('YouTube search API error:', error);
    res.status(500).json({ 
      error: 'Failed to search videos',
      message: error.message 
    });
  }
}