import { getDayName } from "../utils/dateUtils";

function Forecast({ daily }) {

    return (

        <section className="forecast-section">

            <h2>5-Day Forecast</h2>

            <div className="forecast-grid">

                {daily.time.map((date, index) => (

                    <div className="forecast-card" key={date}>

                        <p>{getDayName(date)}</p>

                        <span>
                            {daily.weather_code[index] === 0 ? "☀️" : "🌤️"}
                        </span>

                        <h3>
                            {Math.round(daily.temperature_2m_max[index])}°
                        </h3>

                        <p>
                            {Math.round(daily.temperature_2m_min[index])}°
                        </p>

                        <small>
                            Rain: {daily.precipitation_probability_max[index] ?? 0}%
                        </small>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default Forecast;