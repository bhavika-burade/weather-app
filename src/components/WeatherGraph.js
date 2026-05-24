import React from "react";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts";

function WeatherGraph({ forecast }) {

    const data = forecast.map((item) => ({

        time: item.dt_txt.split(" ")[1],

        temp: item.main.temp
    }));


    return (

        <div className="graph-card">

            <h2>Temperature Forecast</h2>

            <ResponsiveContainer
                width="100%"
                height={300}
            >

                <LineChart data={data}>

                    <XAxis dataKey="time" />

                    <YAxis />

                    <Tooltip />

                    <Line
                        type="monotone"
                        dataKey="temp"
                    />

                </LineChart>

            </ResponsiveContainer>

        </div>
    );
}

export default WeatherGraph;