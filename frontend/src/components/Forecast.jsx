import React from 'react';
import './Forecast.css';

const Forecast = ({ forecast }) => {
  if (!forecast || !forecast.list) return null;

  // Filter out 1 reading per day (e.g., around noon)
  const dailyData = forecast.list.filter(item => item.dt_txt.includes('12:00:00'));

  return (
    <div className="forecast-container">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-scroll">
        {dailyData.map((day, index) => {
          const date = new Date(day.dt * 1000);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          const condition = day.weather[0].main.toLowerCase();
          
          let sunOpacity = 1.0;
          let sunColor = '#facc15'; // Very bright yellow
          let sunShadow = '0 0 15px #facc15';
          let isRaining = false;
          let isCloudy = false;

          if (condition === 'clear') {
            sunOpacity = 1.0;
            sunColor = '#facc15';
            sunShadow = '0 0 20px #facc15';
          } else if (condition === 'clouds') {
            sunOpacity = 0.7;
            sunColor = '#fde047';
            sunShadow = '0 0 10px #fde047';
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
            sunShadow = '0 0 5px #fef08a';
          }
          
          return (
            <div key={index} className="forecast-card glass-panel">
              <span className="forecast-day">{dayName}</span>
              <div className="mini-icon-container">
                <div 
                  className="mini-dynamic-sun" 
                  style={{ 
                    backgroundColor: sunColor, 
                    boxShadow: sunShadow,
                    opacity: sunOpacity
                  }}
                ></div>
                {isCloudy && <div className="mini-dynamic-cloud"></div>}
                {isRaining && (
                  <div className="mini-dynamic-rain">
                    <div className="mini-drop"></div>
                    <div className="mini-drop"></div>
                  </div>
                )}
              </div>
              <span className="forecast-temp">{Math.round(day.main.temp)}°</span>
              <span className="forecast-cond">{day.weather[0].main}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Forecast;
