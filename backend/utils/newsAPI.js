/**
 * News API Service
 * Handles fetching news from external News API with language and category support
 */

const axios = require('axios');

const NEWS_API_BASE_URL = 'https://newsapi.org/v2';
const NEWS_API_KEY = process.env.NEWS_API_KEY;

/**
 * Language to country code mapping for News API
 */
const languageCountryMap = {
  en: 'us',
  hi: 'in',
  gu: 'in', // Gujarat region uses India as country
};

/**
 * Get news articles based on language, category, and search query
 * @param {string} language - Language code (en, hi, gu)
 * @param {string} category - News category
 * @param {string} searchQuery - Optional search query
 * @param {number} page - Page number for pagination
 * @returns {Promise<Object>} Articles and metadata
 */
const getNews = async (language = 'en', category = 'general', searchQuery = '', page = 1) => {
  try {
    const countryCode = languageCountryMap[language] || 'us';
    
    let url = `${NEWS_API_BASE_URL}/top-headlines`;
    const params = {
      country: countryCode,
      category: category || 'general',
      language: language,
      apiKey: NEWS_API_KEY,
      page: page,
      pageSize: 20,
    };

    // If search query is provided, use search instead
    if (searchQuery && searchQuery.trim()) {
      url = `${NEWS_API_BASE_URL}/everything`;
      params.q = searchQuery;
      delete params.country;
      delete params.category;
    }

    const response = await axios.get(url, { params });

    return {
      status: response.data.status,
      totalResults: response.data.totalResults,
      articles: response.data.articles || [],
    };
  } catch (error) {
    console.error('News API Error:', error.message);
    throw new Error('Failed to fetch news from external API');
  }
};

/**
 * Get news by specific category
 */
const getNewsByCategory = async (language = 'en', category = 'general', page = 1) => {
  return getNews(language, category, '', page);
};

/**
 * Search news
 */
const searchNews = async (query, language = 'en', page = 1) => {
  return getNews(language, 'general', query, page);
};

module.exports = {
  getNews,
  getNewsByCategory,
  searchNews,
};
