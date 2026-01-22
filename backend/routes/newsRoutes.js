/**
 * News Routes
 * GET /api/news/personalized - Get personalized news
 * GET /api/news/category/:category - Get news by category
 * GET /api/news/search - Search news
 * POST /api/news/save - Save article
 * GET /api/news/saved - Get saved articles
 * DELETE /api/news/saved/:articleId - Remove saved article
 */

const express = require('express');
const {
  getPersonalizedNews,
  getNewsByCategories,
  searchNewsByQuery,
  saveArticle,
  getSavedArticles,
  removeSavedArticle,
} = require('../controllers/newsController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Public news endpoints (no auth required for browsing)
router.get('/personalized', getPersonalizedNews);
router.get('/category/:category', getNewsByCategories);
router.get('/search', searchNewsByQuery);

// Protected endpoints (auth required for saving)
router.use(authenticateToken);
router.post('/save', saveArticle);
router.get('/saved', getSavedArticles);
router.delete('/saved/:articleId', removeSavedArticle);

module.exports = router;
