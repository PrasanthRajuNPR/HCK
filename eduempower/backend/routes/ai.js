const express = require('express');
const router = express.Router();
const { generateRoadmap } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

router.post('/generate-roadmap', protect, generateRoadmap);

module.exports = router;
