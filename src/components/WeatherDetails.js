import React from 'react';

const DetailCard = ({ icon, label, value }) => (
  <div className="detail-card">
    <span className="detail-icon">{icon}</span>
    <span className="detail-value">{value}</span>
    <span className="detail-label">{label}</span>
  </div>
);

const getWindDirection = (deg) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
};

export default function WeatherDetails({ data }) {
  const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const visibilityKm = (data.visibility / 1000).toFixed(1);

  return (
    <div className="details-section">
      <h2 className="section-title">Conditions</h2>
      <div className="details-grid">
        <DetailCard icon="💧" label="Humidity" value={`${data.main.humidity}%`} />
        <DetailCard icon="💨" label="Wind" value={`${data.wind.speed} m/s ${getWindDirection(data.wind.deg)}`} />
        <DetailCard icon="👁" label="Visibility" value={`${visibilityKm} km`} />
        <DetailCard icon="🌡" label="Pressure" value={`${data.main.pressure} hPa`} />
        <DetailCard icon="🌅" label="Sunrise" value={sunrise} />
        <DetailCard icon="🌇" label="Sunset" value={sunset} />
      </div>
    </div>
  );
}
