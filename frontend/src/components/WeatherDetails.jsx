import React from 'react';
import './WeatherDetails.css';

const WeatherDetails = ({ weather }) => {
  if (!weather) return null;

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const details = [
    { label: 'Feels Like', value: `${Math.round(weather.main.feels_like)}°C`, icon: '🌡️' },
    { label: 'Humidity', value: `${weather.main.humidity}%`, icon: '💧' },
    { label: 'Wind Speed', value: `${weather.wind.speed} m/s`, icon: '💨' },
    { label: 'Pressure', value: `${weather.main.pressure} hPa`, icon: '⏲️' },
    { label: 'Visibility', value: `${(weather.visibility / 1000).toFixed(1)} km`, icon: '👁️' },
    { label: 'Sunrise', value: formatTime(weather.sys.sunrise), icon: '🌅' },
    { label: 'Sunset', value: formatTime(weather.sys.sunset), icon: '🌇' },
  ];

  return (
    <div className="details-grid">
      {details.map((detail, index) => (
        <div key={index} className="detail-card glass-panel">
          <span className="detail-icon">{detail.icon}</span>
          <div className="detail-info">
            <span className="detail-label">{detail.label}</span>
            <span className="detail-value">{detail.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WeatherDetails;
