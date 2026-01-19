/**
 * Admin Routes
 * GET /api/admin/stats - Get admin dashboard stats
 */

const express = require('express');
const { getStats } = require('../controllers/adminController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All admin routes require authentication
router.use(authenticateToken);

router.get('/stats', getStats);

module.exports = router;
