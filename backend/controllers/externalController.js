const externalService = require('../services/externalService');

// @desc    Get current weather (cached)
// @route   GET /api/external/weather
// @access  Public
const getWeatherInfo = async (req, res, next) => {
  try {
    const { lat, lon } = req.query;
    const weather = await externalService.getWeather(lat, lon);
    res.status(200).json({
      success: true,
      weather,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get random daily quote (cached)
// @route   GET /api/external/quote
// @access  Public
const getRandomQuoteInfo = async (req, res, next) => {
  try {
    const quote = await externalService.getRandomQuote();
    res.status(200).json({
      success: true,
      quote,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWeatherInfo,
  getRandomQuoteInfo,
};
