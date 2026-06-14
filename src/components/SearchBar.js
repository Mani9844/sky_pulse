import React from 'react';

export default function SearchBar({ city, setCity, onSearch, onDetect, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(city);
  };

  return (
    <div className="search-section">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          className="search-input"
          type="text"
          placeholder="Search city… e.g. Hyderabad"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          disabled={loading}
        />
        <button className="search-btn" type="submit" disabled={loading || !city.trim()}>
          Search
        </button>
      </form>
      <button className="locate-btn" onClick={onDetect} disabled={loading}>
        <span>📍</span> Use My Location
      </button>
    </div>
  );
}
