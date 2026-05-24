import React from "react";

import "../styles/SearchHistory.css";

function SearchHistory({ history }) {

    return (

        <div className="history">

            <h3>Recent Searches</h3>

            {
                history.map((item, index) => (

                    <span key={index}>
                        {item}
                    </span>
                ))
            }

        </div>
    );
}

export default SearchHistory;