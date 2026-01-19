/**
 * Preferences Routes
 * GET /api/preferences - Get user preferences
 * PUT /api/preferences - Update user preferences
 */

const express = require('express');
const { updatePreferences, getPreferences } = require('../controllers/preferencesController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All preference routes require authentication
router.use(authenticateToken);

router.get('/', getPreferences);
router.put('/', updatePreferences);

module.exports = router;
