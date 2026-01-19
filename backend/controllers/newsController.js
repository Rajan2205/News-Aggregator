/**
 * News Controller
 * Handles news fetching and filtering
 */

const { getNews, getNewsByCategory, searchNews } = require('../utils/newsAPI');
const SavedArticle = require('../models/SavedArticle');
const User = require('../models/User');

/**
 * Get personalized news based on user's preferences
 * GET /api/news/personalized
 */
const getPersonalizedNews = async (req, res, next) => {
  try {
    const { page = 1 } = req.query;
    
    // Get user's preferences
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    let allArticles = [];
    let totalResults = 0;

    // If user has selected categories, fetch news from each
    if (user.selectedCategories && user.selectedCategories.length > 0) {
      for (const category of user.selectedCategories) {
        const result = await getNewsByCategory(user.preferredLanguage, category, page);
        allArticles = [...allArticles, ...result.articles];
        totalResults += result.totalResults;
      }
    } else {
      // Default: fetch general news
      const result = await getNewsByCategory(user.preferredLanguage, 'general', page);
      allArticles = result.articles;
      totalResults = result.totalResults;
    }

    res.status(200).json({
      success: true,
      data: {
        articles: allArticles.slice(0, 20), // Limit to 20 articles
        totalResults: totalResults,
        page: parseInt(page),
      },
    });
  } catch (error) {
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

    const result = await getNewsByCategory(language, category, page);

    res.status(200).json({
      success: true,
      data: {
        articles: result.articles,
        totalResults: result.totalResults,
        page: parseInt(page),
      },
    });
  } catch (error) {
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

    res.status(200).json({
      success: true,
      data: {
        articles: result.articles,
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
