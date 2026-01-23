const axios = require('axios');

const DEFAULT_COORDS = { lat: 40.7128, lon: -74.0060 }; // New York fallback

// Returns temperature in Celsius for provided coordinates
const getWeather = async (req, res, next) => {
  const apiKey = process.env.WEATHER_API_KEY;

  // If no API key is provided, fail fast with a predictable fallback value
  if (!apiKey) {
    return res.status(200).json({
      success: false,
      temperature: 25,
      source: 'fallback',
      message: 'No weather API key configured',
    });
  }

  const latitude = parseFloat(req.query.lat);
  const longitude = parseFloat(req.query.lon);

  const coords = {
    lat: Number.isFinite(latitude) ? latitude : DEFAULT_COORDS.lat,
    lon: Number.isFinite(longitude) ? longitude : DEFAULT_COORDS.lon,
  };

  try {
    const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: {
        lat: coords.lat,
        lon: coords.lon,
        units: 'metric',
        appid: apiKey,
      },
    });

    const temp = response?.data?.main?.temp;

    if (typeof temp !== 'number') {
      throw new Error('Invalid temperature from OpenWeather');
    }

    return res.status(200).json({
      success: true,
      temperature: temp,
      location: {
        name: response?.data?.name,
        country: response?.data?.sys?.country,
      },
      source: 'openweathermap',
    });
  } catch (error) {
    // Log and return a predictable fallback instead of propagating the error
    console.error('Weather service error:', error.message);
    return res.status(200).json({
      success: false,
      temperature: 25,
      source: 'fallback',
      message: 'Unable to fetch live weather',
    });
  }
};

module.exports = { getWeather };
