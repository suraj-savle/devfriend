import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'data', 'news.json');

// Helper functions
function getNewsData() {
  try {
    const file = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(file);
  } catch (error) {
    console.error('Error reading news data:', error);
    return [];
  }
}

function saveNewsData(data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error saving news data:', error);
    throw new Error('Failed to save news data');
  }
}

// Validation functions
function validateNewsItem(item) {
  const requiredFields = ['title', 'content', 'category', 'url', 'publishedAt'];
  const missingFields = requiredFields.filter(field => !item[field]);
  
  if (missingFields.length > 0) {
    throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
  }

  if (!item.image && !item.video) {
    throw new Error('At least one of image or video is required');
  }

  if (item.url && !isValidUrl(item.url)) {
    throw new Error('Invalid URL format');
  }

  if (item.publishedAt && !isValidDate(item.publishedAt)) {
    throw new Error('Invalid date format');
  }
}

function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

function isValidDate(dateString) {
  return !isNaN(Date.parse(dateString));
}

// API handler
export default function handler(req, res) {
  try {
    switch (req.method) {
      case 'GET':
        handleGetRequest(res);
        break;
      case 'POST':
        handlePostRequest(req, res);
        break;
      default:
        res.setHeader('Allow', ['GET', 'POST']);
        res.status(405).json({ error: `Method ${req.method} not allowed` });
    }
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function handleGetRequest(res) {
  try {
    let data = getNewsData();

    // Separate and sort news
    const sponsored = data.filter(n => n.isSponsored)
      .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    
    const normal = data.filter(n => !n.isSponsored)
      .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

    res.status(200).json({
      success: true,
      data: [...sponsored, ...normal],
      count: data.length
    });
  } catch (error) {
    throw new Error('Failed to process news data');
  }
}

async function handlePostRequest(req, res) {
  try {
    const newsItem = req.body;
    validateNewsItem(newsItem);

    const data = getNewsData();
    const newId = data.length > 0 ? Math.max(...data.map(n => n.id)) + 1 : 1;

    const newItem = {
      id: newId,
      title: newsItem.title.trim(),
      content: newsItem.content.trim(),
      category: newsItem.category.toLowerCase(),
      isSponsored: Boolean(newsItem.isSponsored),
      image: newsItem.image?.trim() || '',
      video: newsItem.video?.trim() || '',
      url: newsItem.url.trim(),
      publishedAt: new Date(newsItem.publishedAt).toISOString()
    };

    data.push(newItem);
    saveNewsData(data);

    res.status(201).json({
      success: true,
      message: 'News item added successfully',
      data: newItem
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}