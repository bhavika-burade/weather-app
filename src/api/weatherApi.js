import axios from "axios";

const API_KEY =
    "db8c37a724ddb465665aa432f1bfc1cb";


/* CURRENT WEATHER */

export const getWeather = async (city) => {

    const cityName =
        city.trim();

    const response =
        await axios.get(

            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&units=metric&appid=${API_KEY}`

        );

    return response.data;
};


/* FORECAST WEATHER */

export const getForecast = async (city) => {

    const cityName =
        city.trim();

    const response =
        await axios.get(

            `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(cityName)}&units=metric&appid=${API_KEY}`

        );

    return response.data;
};