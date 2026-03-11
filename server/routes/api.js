const express = require('express');
const router = express.Router();
const multer = require('multer');
const personalityController = require('../controllers/personalityController');

const upload = multer({ storage: multer.memoryStorage() });

// Endpoint to analyze uploaded text or files to extract personality
router.post('/analyze', upload.array('files'), personalityController.analyzePersonality);

// Endpoint to chat with the cloned personality
router.post('/chat', personalityController.chatWithCustomPersonality);

module.exports = router;
