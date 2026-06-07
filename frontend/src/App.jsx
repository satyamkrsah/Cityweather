import React, { useState } from 'react';
import BackgroundElements from './components/BackgroundElements';
import ThemeToggle from './components/ThemeToggle';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import Forecast from './components/Forecast';
import TodayGraph from './components/TodayGraph';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://citywather-app.onrender.com/api/weather?city=${city}`);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch weather');
      }

      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <BackgroundElements weather={weatherData?.current} />
      <ThemeToggle />

      <main className="dashboard-container">
        <header className="dashboard-header">
          <h1 className="logo-text">City<span>Weather</span></h1>
        </header>

        <SearchBar onSearch={fetchWeather} loading={loading} />

        {error && (
          <div className="error-card glass-panel">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
          </div>
        )}

        {weatherData && !loading && (
          <div className="dashboard-content fade-in">
            <WeatherCard weather={weatherData.current} />
            <WeatherDetails weather={weatherData.current} />
            <TodayGraph forecast={weatherData.forecast} />
            <Forecast forecast={weatherData.forecast} />
          </div>
        )}

        {!weatherData && !loading && !error && (
          <div className="empty-state">
            <div className="empty-icon glass-panel">🌍</div>
            <h2>Discover the weather</h2>
            <p>Search for a city to get started</p>
          </div>
        )}
      </main>
    </>
  );
}

export default App;
