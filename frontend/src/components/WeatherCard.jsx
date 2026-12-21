import {
    Droplets,
    Wind,
    Thermometer,
    CloudRain
} from "lucide-react";

const getWeatherInfo = (code) => {

    if (code === 0) return { label: "Clear Sky", icon: "☀️" };

    if ([1, 2, 3].includes(code)) {
        return { label: "Partly Cloudy", icon: "⛅" };
    }

    if ([45, 48].includes(code)) {
        return { label: "Foggy", icon: "🌫️" };
    }

    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
        return { label: "Rainy", icon: "🌧️" };
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return { label: "Snowy", icon: "❄️" };
    }

    if ([95, 96, 99].includes(code)) {
        return { label: "Thunderstorm", icon: "⛈️" };
    }

    return { label: "Cloudy", icon: "☁️" };
};

function WeatherCard({ weather }) {

    const current = weather.current;
    const location = weather.location;

    const weatherInfo = getWeatherInfo(current.weather_code);

    return (

        <section className="weather-card">

            <div className="weather-location">

                <div>
                    <h2>{location.name}</h2>
                    <p>{location.country}</p>
                </div>

                <span>{weatherInfo.icon}</span>

            </div>

            <div className="temperature-section">

                <h1>
                    {Math.round(current.temperature_2m)}°
                </h1>

                <p>{weatherInfo.label}</p>

                <p>
                    Feels like {Math.round(current.apparent_temperature)}°
                </p>

            </div>

            <div className="weather-details">

                <div className="detail-item">
                    <Thermometer />
                    <p>Humidity</p>
                    <h3>{current.relative_humidity_2m}%</h3>
                </div>

                <div className="detail-item">
                    <Wind />
                    <p>Wind Speed</p>
                    <h3>{current.wind_speed_10m} km/h</h3>
                </div>

                <div className="detail-item">
                    <Droplets />
                    <p>Precipitation</p>
                    <h3>{current.precipitation} mm</h3>
                </div>

                <div className="detail-item">
                    <CloudRain />
                    <p>Weather</p>
                    <h3>{weatherInfo.label}</h3>
                </div>

            </div>

        </section>
    );
}

export default WeatherCard;