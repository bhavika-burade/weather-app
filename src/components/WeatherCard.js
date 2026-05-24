import React from "react";

import "../styles/WeatherCard.css";
import {
    WiDaySunny,
    WiRain,
    WiCloud,
    WiSnow,
    WiThunderstorm
} from "react-icons/wi";
function WeatherCard({ weather }) {

    const weatherType =
        weather.weather[0].main;

    return (

        <div className="weather-card">

            <h1>{weather.name}</h1>

            {
                weatherType === "Clear" ?

                    <WiDaySunny size={120} />

                    :

                    weatherType === "Rain" ?

                        <WiRain size={120} />

                        :

                        weatherType === "Clouds" ?

                            <WiCloud size={120} />

                            :

                            weatherType === "Snow" ?

                                <WiSnow size={120} />

                                :

                                <WiThunderstorm size={120} />
            }

            <h2>{weather.main.temp}°C</h2>

            <p>{weather.weather[0].description}</p>

            <div className="weather-details">

                <div>
                    <h3>Feels Like</h3>
                    <p>{weather.main.feels_like}°C</p>
                </div>

                <div>
                    <h3>Humidity</h3>
                    <p>{weather.main.humidity}%</p>
                </div>

                <div>
                    <h3>Wind</h3>
                    <p>{weather.wind.speed} km/h</p>
                </div>

                <div>
                    <h3>Pressure</h3>
                    <p>{weather.main.pressure}</p>
                </div>

            </div>

        </div>
    );
}

export default WeatherCard;