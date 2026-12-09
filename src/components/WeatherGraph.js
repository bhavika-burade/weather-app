
import React from "react";
import "../styles/WeatherGraph.css";

function WeatherGraph({ forecast }) {
    if (!forecast || forecast.length === 0) {
        return null;
    }

    const temperatures = forecast.map((item) =>
        Math.round(item.main.temp)
    );

    const minTemp = Math.min(...temperatures) - 3;
    const maxTemp = Math.max(...temperatures) + 3;

    const width = 600;
    const height = 220;
    const padding = 35;

    const points = temperatures.map((temp, index) => {
        const x =
            padding +
            (index * (width - padding * 2)) /
            Math.max(temperatures.length - 1, 1);

        const y =
            height -
            padding -
            ((temp - minTemp) / (maxTemp - minTemp)) *
            (height - padding * 2);

        return { x, y, temp };
    });

    const linePoints = points
        .map((point) => `${point.x},${point.y}`)
        .join(" ");

    const areaPoints = [
        `${points[0].x},${height - padding}`,
        ...points.map((point) => `${point.x},${point.y}`),
        `${points[points.length - 1].x},${height - padding}`
    ].join(" ");

    return (
        <div className="weather-graph">
            <div className="graph-header">
                <div>
                    <h2>Temperature Trend</h2>
                    <p>Upcoming days temperature overview</p>
                </div>
                <span>°C</span>
            </div>

            <div className="graph-wrapper">
                <svg
                    viewBox={`0 0 ${width} ${height}`}
                    className="temperature-chart"
                    role="img"
                    aria-label="Temperature forecast graph"
                >
                    <defs>
                        <linearGradient
                            id="graphGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="0%"
                                stopColor="#ffffff"
                                stopOpacity="0.35"
                            />
                            <stop
                                offset="100%"
                                stopColor="#ffffff"
                                stopOpacity="0.02"
                            />
                        </linearGradient>
                    </defs>

                    <polygon
                        points={areaPoints}
                        fill="url(#graphGradient)"
                    />

                    <polyline
                        points={linePoints}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    {points.map((point, index) => (
                        <g key={forecast[index].dt}>
                            <circle
                                cx={point.x}
                                cy={point.y}
                                r="5"
                                fill="#ffffff"
                                stroke="#70c7ff"
                                strokeWidth="3"
                            />

                            <text
                                x={point.x}
                                y={point.y - 15}
                                textAnchor="middle"
                                fill="#ffffff"
                                fontSize="13"
                                fontWeight="600"
                            >
                                {point.temp}°
                            </text>
                        </g>
                    ))}
                </svg>
            </div>

            <div className="graph-days">
                {forecast.map((item) => (
                    <span key={item.dt}>
                        {new Date(item.dt_txt).toLocaleDateString(
                            "en-US",
                            { weekday: "short" }
                        )}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default WeatherGraph;
