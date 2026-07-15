const express = require('express');
const router = express.Router();
// IMPORTANT: Use the exact name from your sidebar: 'AiController'
const aiController = require('../controllers/AiController');

router.post('/check-eligibility', aiController.checkEligibility);

module.exports = router;