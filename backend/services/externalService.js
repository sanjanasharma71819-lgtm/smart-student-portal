const NodeCache = require('node-cache');
const https = require('https');

// Initialize cache: weather cache for 15m, quote cache for 1h
const apiCache = new NodeCache({ stdTTL: 900, checkperiod: 60 });

// Helper to make HTTPS requests without external library dependency
const makeHttpRequest = (url) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      
      if (res.statusCode < 200 || res.statusCode >= 300) {
        return reject(new Error(`Request failed with status ${res.statusCode}`));
      }

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(new Error('Failed to parse JSON response'));
        }
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
};

// Retry wrapper with exponential backoff
const requestWithRetry = async (url, retries = 3, delay = 1000) => {
  for (let i = 0; i < retries; i++) {
    try {
      return await makeHttpRequest(url);
    } catch (error) {
      if (i === retries - 1) throw error;
      console.warn(`API call failed (Attempt ${i + 1}/${retries}). Retrying in ${delay}ms... Error: ${error.message}`);
      await new Promise(res => setTimeout(res, delay));
      delay *= 2;
    }
  }
};

const getWeather = async (lat = '40.7128', lon = '-74.0060') => {
  const cacheKey = `weather_${lat}_${lon}`;
  const cachedData = apiCache.get(cacheKey);
  
  if (cachedData) {
    console.log('[Cache Hit] Returning cached weather data');
    return cachedData;
  }

  try {
    let url;
    const apiKey = process.env.WEATHER_API_KEY;
    
    if (apiKey) {
      // Use OpenWeatherMap
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
    } else {
      // Use Open-Meteo (No API Key Required)
      url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
    }

    const response = await requestWithRetry(url);
    let weatherData;

    if (apiKey) {
      weatherData = {
        temp: response.main.temp,
        condition: response.weather[0].main,
        description: response.weather[0].description,
        humidity: response.main.humidity,
        windSpeed: response.wind.speed,
        source: 'OpenWeatherMap',
      };
    } else {
      // Format Open-Meteo data to match our schema
      const current = response.current_weather;
      weatherData = {
        temp: current.temperature,
        condition: getWeatherConditionText(current.weathercode),
        description: `WMO Code: ${current.weathercode}`,
        humidity: 65, // Standard mock humidity since open-meteo current_weather excludes it without extra params
        windSpeed: current.windspeed,
        source: 'Open-Meteo (Keyless)',
      };
    }

    apiCache.set(cacheKey, weatherData);
    return weatherData;
  } catch (error) {
    console.error(`Weather API Error: ${error.message}. Returning fallback weather.`);
    // Fallback data
    return {
      temp: 21.5,
      condition: 'Partly Cloudy',
      description: 'Partly cloudy sky (fallback)',
      humidity: 55,
      windSpeed: 3.6,
      source: 'Local Fallback',
    };
  }
};

const getRandomQuote = async () => {
  const cacheKey = 'random_quote';
  const cachedData = apiCache.get(cacheKey);

  if (cachedData) {
    console.log('[Cache Hit] Returning cached quote');
    return cachedData;
  }

  try {
    // ZenQuotes API is very reliable
    const response = await requestWithRetry('https://zenquotes.io/api/random');
    if (response && response[0]) {
      const quoteData = {
        text: response[0].q,
        author: response[0].a,
        source: 'ZenQuotes',
      };
      apiCache.set(cacheKey, quoteData, 3600); // Cache quotes for 1 hour
      return quoteData;
    }
    throw new Error('Invalid quote response format');
  } catch (error) {
    console.error(`Quote API Error: ${error.message}. Returning fallback quote.`);
    
    // Set of fallback quotes in case of offline state
    const fallbacks = [
      { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
      { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
      { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
      { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
      { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" }
    ];
    
    const randomFallback = fallbacks[Math.floor(Math.random() * fallbacks.length)];
    return {
      ...randomFallback,
      source: 'Local Fallback',
    };
  }
};

// Helper for WMO weather codes (Open-Meteo)
function getWeatherConditionText(code) {
  if (code === 0) return 'Clear Sky';
  if (code >= 1 && code <= 3) return 'Partly Cloudy';
  if (code >= 45 && code <= 48) return 'Foggy';
  if (code >= 51 && code <= 55) return 'Drizzle';
  if (code >= 61 && code <= 65) return 'Rainy';
  if (code >= 71 && code <= 77) return 'Snowy';
  if (code >= 80 && code <= 82) return 'Rain Showers';
  if (code >= 95 && code <= 99) return 'Thunderstorm';
  return 'Cloudy';
}

module.exports = {
  getWeather,
  getRandomQuote,
};
