import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const date = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const time = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  // Dynamic icon styling
  let sunOpacity = 1.0;
  let sunColor = '#fbbf24'; // Yellow
  let sunShadow = '0 0 30px #facc15';
  let isRaining = false;
  let isCloudy = false;

  const condition = weather.weather[0].main.toLowerCase();

  if (condition === 'clear') {
    sunOpacity = 1.0;
    sunColor = '#facc15';
    sunShadow = '0 0 50px #facc15, 0 0 100px #facc15';
  } else if (condition === 'clouds') {
    sunOpacity = 0.6;
    sunColor = '#fde047';
    sunShadow = '0 0 20px #fde047';
    isCloudy = true;
  } else if (condition === 'rain' || condition === 'drizzle' || condition === 'thunderstorm') {
    sunOpacity = 0.3;
    sunColor = '#fef08a';
    sunShadow = 'none';
    isRaining = true;
    isCloudy = true;
  } else {
    sunOpacity = 0.5;
    sunColor = '#fef08a';
    sunShadow = '0 0 10px #fef08a';
  }

  return (
    <div className="weather-main glass-panel">
      <div className="weather-header">
        <div className="location-info">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <p>{date}</p>
          <p className="time">{time}</p>
        </div>
        <div className="custom-icon-container">
          <div 
            className="dynamic-sun" 
            style={{ 
              backgroundColor: sunColor, 
              boxShadow: sunShadow,
              opacity: sunOpacity
            }}
          ></div>
          {isCloudy && <div className="dynamic-cloud"></div>}
          {isRaining && (
            <div className="dynamic-rain">
              <div className="drop"></div>
              <div className="drop"></div>
              <div className="drop"></div>
            </div>
          )}
        </div>
      </div>
      
      <div className="weather-body">
        <div className="temp-container">
          <h1 className="temp">{Math.round(weather.main.temp)}°</h1>
          <p className="condition">{weather.weather[0].description}</p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
