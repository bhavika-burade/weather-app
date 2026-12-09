
import React, { useState } from "react";
import "./styles/App.css";

import Clock from "./components/Clock";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import WeatherGraph from "./components/WeatherGraph";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Keep your valid OpenWeather API key here.
  // If the old key was exposed, generate a new one.
  const API_KEY = "db8c37a724ddb465665aa432f1bfc1cb";

  const searchWeather = async (searchCity) => {
    if (!searchCity.trim()) {
      setError("Please enter a city name");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const geoResponse = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchCity + ",IN")}&limit=1&appid=${API_KEY}`
      );

      const locations = await geoResponse.json();

      if (!geoResponse.ok) {
        throw new Error(locations.message || "Location search failed");
      }

      if (!locations.length) {
        throw new Error("City not found");
      }

      const { lat, lon } = locations[0];

      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );

      const weatherData = await weatherResponse.json();

      if (!weatherResponse.ok) {
        throw new Error(weatherData.message || "Weather not available");
      }

      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );

      const forecastData = await forecastResponse.json();

      if (!forecastResponse.ok) {
        throw new Error(forecastData.message || "Forecast not available");
      }

      const dailyForecast = forecastData.list
        .filter((item) => item.dt_txt.includes("12:00:00"))
        .slice(0, 5);

      setWeather(weatherData);
      setForecast(dailyForecast);
      setCity("");
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    searchWeather(city);
  };

  return (
    <div className="app">
      <main className="weather-container">
        <div className="dashboard-grid">

          <section className="dashboard-current">
            <Clock />

            {weather ? (
              <WeatherCard weather={weather} />
            ) : (
              <div className="welcome-card">
                <h1>Weather Dashboard</h1>
                <p>Check current weather conditions in your city.</p>
              </div>
            )}
          </section>

          <section className="dashboard-forecast">
            <div className="dashboard-section-heading">
              <h2>5-Day Forecast</h2>
              <span>Daily Forecast</span>
            </div>

            {forecast.length > 0 ? (
              forecast.map((item) => (
                <ForecastCard key={item.dt} data={item} />
              ))
            ) : (
              <p className="empty-message">
                Search a city to see the forecast.
              </p>
            )}
          </section>

          <section className="dashboard-side">
            <form className="dashboard-search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search location..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />

              <button type="submit" disabled={loading}>
                {loading ? "Searching..." : "Search"}
              </button>
            </form>

            <h2 className="details-heading">Weather Details</h2>

            {weather ? (
              <div className="dashboard-details">
                <div className="dashboard-detail-card">
                  <span>💧 Humidity</span>
                  <h2>{weather.main.humidity}%</h2>
                </div>

                <div className="dashboard-detail-card">
                  <span>💨 Wind</span>
                  <h2>{weather.wind.speed} m/s</h2>
                </div>

                <div className="dashboard-detail-card">
                  <span>🌡️ Pressure</span>
                  <h2>{weather.main.pressure} hPa</h2>
                </div>

                <div className="dashboard-detail-card">
                  <span>☀️ Visibility</span>
                  <h2>{(weather.visibility / 1000).toFixed(1)} km</h2>
                </div>
              </div>
            ) : (
              <p className="empty-message">
                Weather details will appear here.
              </p>
            )}
          </section>

          <section className="dashboard-graph">
            {forecast.length > 0 ? (
              <WeatherGraph forecast={forecast} />
            ) : (
              <p className="empty-message">
                Temperature graph will appear here.
              </p>
            )}
          </section>

        </div>

        {loading && <p className="loading-message">Loading Weather...</p>}
        {error && <p className="error-message">{error}</p>}
      </main>
    </div>
  );
}

export default App;
