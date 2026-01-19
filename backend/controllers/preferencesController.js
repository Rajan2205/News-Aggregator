/**
 * User Preferences Controller
 * Handles user preferences and settings
 */

const User = require('../models/User');

/**
 * Update user preferences
 * PUT /api/preferences
 */
const updatePreferences = async (req, res, next) => {
  try {
    const { preferredLanguage, selectedCategories } = req.body;

    const updateData = {};
    if (preferredLanguage) {
      updateData.preferredLanguage = preferredLanguage;
    }
    if (selectedCategories && Array.isArray(selectedCategories)) {
      updateData.selectedCategories = selectedCategories;
    }

    const user = await User.findByIdAndUpdate(req.userId, updateData, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Preferences updated successfully',
      user: {
        id: user._id,
        name: user.name,
        preferredLanguage: user.preferredLanguage,
        selectedCategories: user.selectedCategories,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get user preferences
 * GET /api/preferences
 */
const getPreferences = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      data: {
        preferredLanguage: user.preferredLanguage,
        selectedCategories: user.selectedCategories,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  updatePreferences,
  getPreferences,
};
