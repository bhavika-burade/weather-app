
import React from "react";
import "../styles/ForecastCard.css";

function ForecastCard({ data }) {

    if (!data || !data.main || !data.weather?.[0]) {
        return null;
    }

    const date = new Date(data.dt_txt);
    const weather = data.weather[0];

    const day = date.toLocaleDateString("en-US", {
        weekday: "short"
    });

    const formattedDate = date.toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short"
    });

    const temperature = Math.round(data.main.temp);

    return (

        <div className="forecast-card">

            {/* DATE */}
            <div className="forecast-date-info">
                <h3>{day}</h3>
                <p>{formattedDate}</p>
            </div>

            {/* WEATHER ICON */}
            <div className="forecast-icon">
                <img
                    src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                    alt={weather.description}
                />
            </div>

            {/* TEMPERATURE */}
            <h2>{temperature}°C</h2>

            {/* WEATHER CONDITION */}
            <p className="forecast-description">
                {weather.description}
            </p>

        </div>

    );
}

export default ForecastCard;
