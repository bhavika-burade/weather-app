
import React from "react";
import "../styles/Navbar.css";

function Navbar() {

    return (

        <nav className="navbar">

            <div className="navbar-brand">

                <div className="navbar-logo">
                    <span>🌤️</span>
                </div>

                <div className="navbar-text">

                    <h2>Weather App</h2>

                    <p>Explore the weather around you</p>

                </div>

            </div>

            <div className="navbar-status">

                <span className="status-dot"></span>

                <span>Live Weather</span>

            </div>

        </nav>

    );
}

export default Navbar;
