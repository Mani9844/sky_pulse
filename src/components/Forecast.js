import React from 'react';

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

export default function Forecast({ days, unitSymbol }) {
  return (
    <div className="forecast-section">
      <h2 className="section-title">5-Day Forecast</h2>
      <div className="forecast-row">
        {days.map((day, i) => {
          const date = new Date(day.dt * 1000);
          const dayName = i === 0
            ? 'Today'
            : date.toLocaleDateString('en-US', { weekday: 'short' });
          const emoji = getWeatherEmoji(day.weather[0].id);

          return (
            <div className="forecast-card" key={day.dt}>
              <span className="forecast-day">{dayName}</span>
              <span className="forecast-emoji">{emoji}</span>
              <span className="forecast-desc">{day.weather[0].main}</span>
              <div className="forecast-temps">
                <span className="forecast-high">{Math.round(day.main.temp_max)}{unitSymbol}</span>
                <span className="forecast-low">{Math.round(day.main.temp_min)}{unitSymbol}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
