import React from 'react';

// Map weather condition IDs to emojis
const getWeatherEmoji = (id) => {
  if (id >= 200 && id < 300) return '⛈';
  if (id >= 300 && id < 400) return '🌦';
  if (id >= 500 && id < 600) return '🌧';
  if (id >= 600 && id < 700) return '❄️';
  if (id >= 700 && id < 800) return '🌫';
  if (id === 800) return '☀️';
  if (id === 801) return '🌤';
  if (id === 802) return '⛅';
  if (id >= 803) return '☁️';
  return '🌡';
};

const getDayOfWeek = () => {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
};

export default function CurrentWeather({ data, unitSymbol }) {
  const emoji = getWeatherEmoji(data.weather[0].id);
  const description = data.weather[0].description;

  return (
    <div className="current-weather">
      <div className="current-location">
        <h1 className="city-name">{data.name}, {data.sys.country}</h1>
        <p className="date">{getDayOfWeek()}</p>
      </div>
      <div className="current-main">
        <span className="weather-emoji">{emoji}</span>
        <div className="temp-block">
          <span className="temp-value">{Math.round(data.main.temp)}</span>
          <span className="temp-unit">{unitSymbol}</span>
        </div>
      </div>
      <p className="condition-label">{description.charAt(0).toUpperCase() + description.slice(1)}</p>
      <div className="feels-row">
        <span>Feels like <strong>{Math.round(data.main.feels_like)}{unitSymbol}</strong></span>
        <span>High <strong>{Math.round(data.main.temp_max)}{unitSymbol}</strong></span>
        <span>Low <strong>{Math.round(data.main.temp_min)}{unitSymbol}</strong></span>
      </div>
    </div>
  );
}
