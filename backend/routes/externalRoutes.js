const express = require('express');
const router = express.Router();
const { getWeatherInfo, getRandomQuoteInfo } = require('../controllers/externalController');

router.get('/weather', getWeatherInfo);
router.get('/quote', getRandomQuoteInfo);

module.exports = router;
