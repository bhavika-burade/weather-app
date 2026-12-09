
import React, { useEffect, useState } from "react";
import "../styles/Clock.css";

function Clock() {

    const [time, setTime] = useState(new Date());

    useEffect(() => {

        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);

    }, []);

    const formattedTime = time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    const formattedDate = time.toLocaleDateString("en-US", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    return (

        <div className="clock-container">

            <div className="clock-icon">
                <span>🕒</span>
            </div>

            <div className="clock-content">

                <h2>{formattedTime}</h2>

                <p>{formattedDate}</p>

            </div>

        </div>

    );
}

export default Clock;
