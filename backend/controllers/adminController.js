/**
 * Admin Controller
 * Handles admin-only operations and analytics
 */

const User = require('../models/User');
const SavedArticle = require('../models/SavedArticle');

/**
 * Get admin dashboard stats
 * GET /api/admin/stats
 */
const getStats = async (req, res, next) => {
  try {
    // Check if user is admin
    const user = await User.findById(req.userId);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access only',
      });
    }

    // Get statistics
    const totalUsers = await User.countDocuments();
    const totalSavedArticles = await SavedArticle.countDocuments();

    // Get language preferences distribution
    const languageStats = await User.aggregate([
      {
        $group: {
          _id: '$preferredLanguage',
          count: { $sum: 1 },
        },
      },
    ]);

    // Get popular categories
    const categoryStats = await User.aggregate([
      { $unwind: '$selectedCategories' },
      {
        $group: {
          _id: '$selectedCategories',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalSavedArticles,
        languageStats,
        categoryStats,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStats,
};
