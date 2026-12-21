const API_URL = import.meta.env.VITE_API_BASE_URL;

export const fetchWeather = async (city) => {

    try {

        const response = await fetch(
            `${API_URL}/api/weather?city=${encodeURIComponent(city)}`
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to fetch weather");
        }

        return result.data;

    } catch (error) {

        throw new Error(error.message || "Something went wrong");

    }
};