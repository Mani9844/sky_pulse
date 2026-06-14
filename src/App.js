import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import WeatherDetails from './components/WeatherDetails';
import './App.css';

// ⚠️ Replace with your free API key from https://openweathermap.org/api
const API_KEY = '4197d0728f6e56a25996a2b1679ae94b';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export default function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState('metric'); // 'metric' = °C, 'imperial' = °F

  // Fetch weather by city name
  const fetchWeatherByCity = async (cityName) => {
    if (!cityName.trim()) return;
    setLoading(true);
    setError('');
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        axios.get(`${BASE_URL}/weather?q=${cityName}&appid=${API_KEY}&units=${unit}`),
        axios.get(`${BASE_URL}/forecast?q=${cityName}&appid=${API_KEY}&units=${unit}`)
      ]);
      setWeather(weatherRes.data);
      setForecast(processForecast(forecastRes.data.list));
    } catch (err) {
      setError(err.response?.status === 404
        ? `City "${cityName}" not found. Try another name.`
        : 'Something went wrong. Check your API key or internet connection.'
      );
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch weather by coordinates (auto-detect)
  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError('');
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        axios.get(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`),
        axios.get(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`)
      ]);
      setWeather(weatherRes.data);
      setCity(weatherRes.data.name);
      setForecast(processForecast(forecastRes.data.list));
    } catch (err) {
      setError('Could not fetch weather for your location.');
    } finally {
      setLoading(false);
    }
  };

  // Auto-detect location on load
  const detectLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
      () => {
        setError('Location access denied. Please search for a city manually.');
        setLoading(false);
      }
    );
  };

  useEffect(() => {
    detectLocation();
  }, []); // eslint-disable-line

  // Re-fetch when unit changes
  useEffect(() => {
    if (weather) {
      if (city) fetchWeatherByCity(city);
    }
  }, [unit]); // eslint-disable-line

  // Process 5-day forecast: pick one reading per day (noon)
  const processForecast = (list) => {
    const days = {};
    list.forEach((item) => {
      const date = new Date(item.dt * 1000);
      const dayKey = date.toDateString();
      const hour = date.getHours();
      if (!days[dayKey] || Math.abs(hour - 12) < Math.abs(new Date(days[dayKey].dt * 1000).getHours() - 12)) {
        days[dayKey] = item;
      }
    });
    return Object.values(days).slice(0, 5);
  };

  const unitSymbol = unit === 'metric' ? '°C' : '°F';

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="logo">
          <span className="logo-icon">☁</span>
          <span className="logo-text">SkyPulse</span>
        </div>
        <button
          className="unit-toggle"
          onClick={() => setUnit(u => u === 'metric' ? 'imperial' : 'metric')}
        >
          {unit === 'metric' ? '°C → °F' : '°F → °C'}
        </button>
      </header>

      {/* Search */}
      <SearchBar
        city={city}
        setCity={setCity}
        onSearch={fetchWeatherByCity}
        onDetect={detectLocation}
        loading={loading}
      />

      {/* API Key Warning */}
      {API_KEY === 'YOUR_API_KEY_HERE' && (
        <div className="api-warning">
          ⚠️ Add your free OpenWeatherMap API key in <code>src/App.js</code> to see real weather data.
          Get one free at <a href="https://openweathermap.org/api" target="_blank" rel="noreferrer">openweathermap.org</a>
        </div>
      )}

      {/* Error */}
      {error && <div className="error-box">⚠ {error}</div>}

      {/* Loading */}
      {loading && (
        <div className="loading">
          <div className="spinner" />
          <p>Fetching weather data…</p>
        </div>
      )}

      {/* Weather Content */}
      {!loading && weather && (
        <main className="weather-content">
          <CurrentWeather data={weather} unitSymbol={unitSymbol} />
          <WeatherDetails data={weather} />
          {forecast.length > 0 && <Forecast days={forecast} unitSymbol={unitSymbol} />}
        </main>
      )}

      {/* Empty state */}
      {!loading && !weather && !error && (
        <div className="empty-state">
          <div className="empty-icon">🌤</div>
          <p>Search for a city or allow location access to see weather.</p>
        </div>
      )}
    </div>
  );
}
