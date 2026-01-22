/**
 * News Controller
 * Handles news fetching and filtering
 */

const { getNews, getNewsByCategory, searchNews } = require('../utils/newsAPI');
const { translateArticles } = require('../utils/translator');
const SavedArticle = require('../models/SavedArticle');
const User = require('../models/User');

/**
 * Get personalized news based on user's preferences
 * GET /api/news/personalized
 */
const getPersonalizedNews = async (req, res, next) => {
  try {
    const { page = 1, language = 'en' } = req.query;
    
    console.log(`📰 Getting personalized news - Lang: ${language}, User: ${req.userId ? 'authenticated' : 'anonymous'}`);

    let userLanguage = language;
    let allArticles = [];
    let totalResults = 0;

    // If user is authenticated, get their preferences
    if (req.userId) {
      const user = await User.findById(req.userId);
      if (user) {
        userLanguage = language || user.preferredLanguage || 'en';
        
        // If user has selected categories, fetch from those
        if (user.selectedCategories && user.selectedCategories.length > 0) {
          for (const category of user.selectedCategories) {
            const result = await getNewsByCategory(userLanguage, category, page);
            allArticles = [...allArticles, ...result.articles];
            totalResults += result.totalResults;
          }
        } else {
          // Default: fetch general news
          const result = await getNewsByCategory(userLanguage, 'general', page);
          allArticles = result.articles;
          totalResults = result.totalResults;
        }
      }
    }

    // If not authenticated or no articles yet, fetch general news
    if (!allArticles || allArticles.length === 0) {
      const result = await getNewsByCategory(userLanguage, 'general', page);
      allArticles = result.articles;
      totalResults = result.totalResults;
    }

    // Translate articles if language is not English
    const translatedArticles = await translateArticles(allArticles, userLanguage);

    res.status(200).json({
      success: true,
      data: {
        articles: translatedArticles.slice(0, 20),
        totalResults: totalResults,
        page: parseInt(page),
      },
    });
  } catch (error) {
    console.error('❌ Error in getPersonalizedNews:', error.message);
    next(error);
  }
};

/**
 * Get news by category
 * GET /api/news/category/:category
 */
const getNewsByCategories = async (req, res, next) => {
  try {
    const { category } = req.params;
    const { language = 'en', page = 1 } = req.query;

    console.log(`📰 Getting news by category: ${category}`);

    const result = await getNewsByCategory(language, category, page);

    // Translate articles if language is not English
    const translatedArticles = await translateArticles(result.articles, language);

    res.status(200).json({
      success: true,
      data: {
        articles: translatedArticles,
        totalResults: result.totalResults,
        page: parseInt(page),
      },
    });
  } catch (error) {
    console.error('❌ Error in getNewsByCategories:', error.message);
    next(error);
  }
};

/**
 * Search news
 * GET /api/news/search
 */
const searchNewsByQuery = async (req, res, next) => {
  try {
    const { q, language = 'en', page = 1 } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required',
      });
    }

    const result = await searchNews(q, language, page);

    // Translate articles if language is not English
    const translatedArticles = await translateArticles(result.articles, language);

    res.status(200).json({
      success: true,
      data: {
        articles: translatedArticles,
        totalResults: result.totalResults,
        page: parseInt(page),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Save an article
 * POST /api/news/save
 */
const saveArticle = async (req, res, next) => {
  try {
    const { title, url, urlToImage, source, author, publishedAt, content, category, language, description } = req.body;

    if (!title || !url) {
      return res.status(400).json({
        success: false,
        message: 'Title and URL are required',
      });
    }

    // Check if already saved
    const existing = await SavedArticle.findOne({ userId: req.userId, url });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'Article already saved',
      });
    }

    const savedArticle = new SavedArticle({
      userId: req.userId,
      title,
      description,
      url,
      urlToImage,
      source,
      author,
      publishedAt,
      content,
      category: category || 'general',
      language: language || 'en',
    });

    await savedArticle.save();

    res.status(201).json({
      success: true,
      message: 'Article saved successfully',
      data: savedArticle,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get saved articles for user
 * GET /api/news/saved
 */
const getSavedArticles = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const articles = await SavedArticle.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await SavedArticle.countDocuments({ userId: req.userId });

    res.status(200).json({
      success: true,
      data: {
        articles,
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Remove saved article
 * DELETE /api/news/saved/:articleId
 */
const removeSavedArticle = async (req, res, next) => {
  try {
    const { articleId } = req.params;

    const article = await SavedArticle.findByIdAndDelete(articleId);
    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found',
      });
    }

    // Verify ownership
    if (article.userId.toString() !== req.userId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Article removed from saved',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPersonalizedNews,
  getNewsByCategories,
  searchNewsByQuery,
  saveArticle,
  getSavedArticles,
  removeSavedArticle,
};
