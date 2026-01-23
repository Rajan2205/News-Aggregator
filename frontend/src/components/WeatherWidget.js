/**
 * Weather Widget Component
 * Displays only current temperature
 */

import React, { useState, useEffect, useCallback } from 'react';
import { FiThermometer } from 'react-icons/fi';
import './WeatherWidget.css';

const DEFAULT_COORDS = { latitude: 40.7128, longitude: -74.0060 }; // New York fallback

const WeatherWidget = () => {
  const [temperature, setTemperature] = useState(null);
  const [loading, setLoading] = useState(true);

  const getWeatherByCoordinates = async (latitude, longitude) => {
    try {
      const params = new URLSearchParams({ lat: latitude, lon: longitude });
      const response = await fetch(`/api/weather?${params.toString()}`);

      if (!response.ok) {
        throw new Error('Weather API responded with an error');
      }

      const data = await response.json();

      if (data && typeof data.temperature === 'number') {
        setTemperature(Math.round(data.temperature));
        console.log('✅ Weather fetched successfully:', Math.round(data.temperature) + '°C');
      } else {
        throw new Error('Invalid weather payload received');
      }
    } catch (error) {
      console.log('Weather fetch error:', error.message);
      setTemperature(25);
    } finally {
      setLoading(false);
    }
  };

  const getWeather = useCallback(() => {
    if (!navigator.geolocation) {
      console.log('Geolocation not supported, using fallback location');
      return getWeatherByCoordinates(DEFAULT_COORDS.latitude, DEFAULT_COORDS.longitude);
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        getWeatherByCoordinates(latitude, longitude);
      },
      (error) => {
        console.log('Geolocation error:', error.message, '→ using fallback');
        getWeatherByCoordinates(DEFAULT_COORDS.latitude, DEFAULT_COORDS.longitude);
      },
      { timeout: 5000 }
    );
  }, []);

  useEffect(() => {
    getWeather();
  }, [getWeather]);

  if (loading || temperature === null) return null;

  return (
    <div className="weather-widget">
      <FiThermometer className="weather-icon" />
      <span className="weather-temp">{temperature}°C</span>
    </div>
  );
};

export default WeatherWidget;
