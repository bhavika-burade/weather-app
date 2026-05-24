import React from "react";

import "../styles/ForecastCard.css";

function ForecastCard({ data }) {

    return (

        <div className="forecast-card">

            <h3>
                {data.dt_txt.split(" ")[0]}
            </h3>

            <img
                src={`https://openweathermap.org/img/wn/${data.weather[0].icon}.png`}
                alt="forecast"
            />

            <p>{data.main.temp}°C</p>

        </div>
    );
}

export default ForecastCard;