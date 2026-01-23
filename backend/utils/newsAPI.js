/**
 * News API Service
 * Handles fetching news from external News API with language and category support
 */

const axios = require('axios');

const NEWS_API_BASE_URL = 'https://newsapi.org/v2';
const NEWS_API_KEY = process.env.NEWS_API_KEY;

/**
 * Language to country code mapping for News API
 * Note: News API only supports limited languages (en, ar, de, es, fr, he, it, nl, no, pt, ru, sv, zh)
 * For unsupported languages like Hindi/Gujarati, we fetch English news from US
 * Translation happens backend-side using LibreTranslate
 */
const languageCountryMap = {
  en: 'us',
  hi: 'us',  // Hindi: Get English news from US, translate backend-side
  gu: 'us',  // Gujarati: Get English news from US, translate backend-side
};

// NewsAPI supported top-headline categories
const TOP_HEADLINE_CATEGORIES = new Set([
  'business',
  'entertainment',
  'general',
  'health',
  'science',
  'sports',
  'technology',
]);

// Extra categories resolved via search queries
const CUSTOM_CATEGORY_QUERIES = {
  politics: 'politics OR government',
  environment: 'environment OR climate',
  travel: 'travel OR tourism',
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
    if (!NEWS_API_KEY) {
      console.error('❌ NEWS_API_KEY is not set in environment variables');
      throw new Error('NEWS_API_KEY not configured');
    }

    const countryCode = languageCountryMap[language] || 'us';
    
    // News API only supports: en, ar, de, es, fr, he, it, nl, no, pt, ru, sv, zh
    // For unsupported languages (hi, gu), use English but from the appropriate country
    const apiLanguage = (language === 'hi' || language === 'gu') ? 'en' : language;
    
    let url = `${NEWS_API_BASE_URL}/top-headlines`;
    const params = {
      country: countryCode,
      category: category || 'general',
      language: apiLanguage,
      apiKey: NEWS_API_KEY,
      page: page,
      pageSize: 20,
    };

    console.log(`📨 Fetching ${searchQuery ? 'search' : 'news'} - UI Lang: ${language}, API Lang: ${apiLanguage}, Country: ${countryCode}, Category: ${category}, Page: ${page}`);

    // If search query is provided, use search instead
    if (searchQuery && searchQuery.trim()) {
      url = `${NEWS_API_BASE_URL}/everything`;
      params.q = searchQuery;
      delete params.country;
      delete params.category;
    }

    const response = await axios.get(url, { params });

    console.log(`✅ News API responded with ${response.data.articles?.length || 0} articles`);
    console.log(`📊 Response status: ${response.data.status}, Total Results: ${response.data.totalResults}`);

    return {
      status: response.data.status,
      totalResults: response.data.totalResults,
      articles: response.data.articles || [],
    };
  } catch (error) {
    console.error('❌ News API Error:', error.response?.data || error.message);
    console.error('📍 Full error:', error);
    throw new Error(`Failed to fetch news: ${error.message}`);
  }
};

/**
 * Get news by specific category
 */
const getNewsByCategory = async (language = 'en', category = 'general', page = 1) => {
  const normalizedCategory = (category || 'general').toLowerCase();

  if (TOP_HEADLINE_CATEGORIES.has(normalizedCategory)) {
    return getNews(language, normalizedCategory, '', page);
  }

  const searchQuery = CUSTOM_CATEGORY_QUERIES[normalizedCategory] || normalizedCategory;
  return getNews(language, 'general', searchQuery, page);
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
