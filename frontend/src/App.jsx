import { useState } from "react";

import { fetchWeather } from "./services/weatherApi";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";

import "./App.css";

function App() {

    const [city, setCity] = useState("Delhi");

    const [weather, setWeather] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const handleSearch = async () => {

        if (!city.trim()) return;

        try {

            setLoading(true);
            setError("");

            const data = await fetchWeather(city);

            setWeather(data);

        } catch (err) {

            setError(err.message);
            setWeather(null);

        } finally {

            setLoading(false);

        }
    };

    return (

        <main className="app-container">

            <header className="app-header">

                <h1>SkyCast</h1>

                <p>Your weather, at a glance.</p>

            </header>

            <SearchBar
                city={city}
                setCity={setCity}
                onSearch={handleSearch}
                loading={loading}
            />

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {loading && (
                <p className="loading-message">
                    Fetching weather information...
                </p>
            )}

            {weather && !loading && (

                <>

                    <WeatherCard weather={weather} />

                    <Forecast daily={weather.daily} />

                </>

            )}

        </main>

    );
}

export default App;