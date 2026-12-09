
import React from "react";
import "../styles/WeatherCard.css";

import {
    WiDaySunny,
    WiRain,
    WiCloud,
    WiSnow,
    WiThunderstorm,
    WiFog
} from "react-icons/wi";

function WeatherCard({ weather }) {

    if (!weather || !weather.main || !weather.weather?.[0]) {
        return null;
    }

    const condition = weather.weather[0].main;

    const temperature = Math.round(weather.main.temp);
    const feelsLike = Math.round(weather.main.feels_like);

    const getWeatherIcon = () => {

        switch (condition) {

            case "Clear":
                return <WiDaySunny />;

            case "Rain":
            case "Drizzle":
                return <WiRain />;

            case "Clouds":
                return <WiCloud />;

            case "Snow":
                return <WiSnow />;

            case "Thunderstorm":
                return <WiThunderstorm />;

            case "Mist":
            case "Fog":
            case "Haze":
                return <WiFog />;

            default:
                return <WiDaySunny />;
        }
    };

    return (

        <div className="weather-card">

            {/* CITY AND CONDITION */}
            <div className="weather-card-top">

                <div>
                    <h1>{weather.name}</h1>
                    <p>{weather.sys.country}</p>
                </div>

                <div className="weather-condition">
                    {weather.weather[0].description}
                </div>

            </div>

            {/* TEMPERATURE */}
            <div className="weather-main">

                <div className="weather-icon">
                    {getWeatherIcon()}
                </div>

                <div className="temperature-section">

                    <h2>{temperature}°C</h2>

                    <p>Feels like {feelsLike}°C</p>

                </div>

            </div>

        </div>

    );
}

export default WeatherCard;
