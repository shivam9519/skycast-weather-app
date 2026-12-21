import { getWeatherByCity } from "../services/weather.service.js";

export const getWeather = async (req, res) => {

    try {

        const { city } = req.query;

        // Validate city name

        if (!city || !city.trim()) {
            return res.status(400).json({
                success: false,
                message: "City name is required"
            });
        }

        if (city.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: "City name is too long"
            });
        }

        // Call weather service

        const weather = await getWeatherByCity(city.trim());

        return res.status(200).json({
            success: true,
            data: weather
        });

    } catch (error) {

        console.error("Weather Controller Error:", error.message);

        return res.status(error.statusCode || 502).json({
            success: false,
            message: error.statusCode === 404
                ? error.message
                : "Unable to fetch weather information"
        });
    }
};