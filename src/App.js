import React, { useEffect, useState } from "react";

import "./styles/App.css";

import {
  getWeather,
  getForecast
} from "./api/weatherApi";

import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Clock from "./components/Clock";
import WeatherGraph from "./components/WeatherGraph";
function App() {

  const [city, setCity] = useState("");

  const [weather, setWeather] = useState(null);

  const [forecast, setForecast] = useState([]);

  const [loading, setLoading] = useState(false);

  const [background, setBackground] =
    useState("default");


  /* SEARCH WEATHER */

  const searchWeather = async (searchCity) => {

    const cityName =
      (searchCity || city).trim();

    if (!cityName) return;

    try {

      setLoading(true);

      const weatherData =
        await getWeather(cityName);

      const forecastData =
        await getForecast(cityName);

      setWeather(weatherData);

      setForecast(
        forecastData.list.slice(0, 6)
      );


      /* WEATHER TYPE */

      const weatherType =
        weatherData.weather[0].main;

      const weatherDescription =
        weatherData.weather[0]
          .description
          .toLowerCase();


      /* BACKGROUND CHANGE */

      if (weatherDescription.includes("heavy")) {

        setBackground("heavy-rain");
      }

      else if (
        weatherType === "Thunderstorm"
      ) {

        setBackground("thunder");
      }

      else if (
        weatherType === "Rain"
      ) {

        setBackground("rain");
      }

      else if (
        weatherType === "Clouds"
      ) {

        setBackground("clouds");
      }

      else if (
        weatherType === "Clear"
      ) {

        setBackground("clear");
      }

      else if (
        weatherType === "Snow"
      ) {

        setBackground("snow");
      }

      else {

        setBackground("default");
      }

    } catch (error) {

      alert("City not found");

    } finally {

      setLoading(false);
    }
  };


  /* CURRENT LOCATION WEATHER */

  useEffect(() => {

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        const lat =
          position.coords.latitude;

        const lon =
          position.coords.longitude;

        try {

          setLoading(true);

          const response =
            await fetch(

              `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=db8c37a724ddb465665aa432f1bfc1cb`

            );

          const data =
            await response.json();

          setCity(data.name);

          searchWeather(data.name);

        } catch (error) {

          console.log(error);
        }
      }

    );

  }, []);


  return (

    <div className={`app ${background}`}>

      <Navbar />

      <Clock />

      {/* SEARCH BOX */}

      <div className="search-box">

        <input
          type="text"
          placeholder="Search city..."
          value={city}
          autoComplete="off"
          onChange={(e) =>
            setCity(e.target.value)
          }

          onKeyDown={(e) => {

            if (e.key === "Enter") {

              searchWeather();
            }
          }}
        />

        <button onClick={() => searchWeather()}>
        </button>

      </div>


      {/* LOADER */}

      {loading && <Loader />}


      {/* WEATHER CARD */}

      {
        weather && (
          <WeatherCard
            weather={weather}
          />
        )
      }


      {/* FORECAST */}

      <div className="forecast-container">

        {
          forecast.map((item, index) => (

            <ForecastCard
              key={index}
              data={item}
            />
          ))
        }

      </div>

      {
        forecast.length > 0 && (

          <WeatherGraph
            forecast={forecast}
          />
        )
      }

    </div>
  );
}

export default App;