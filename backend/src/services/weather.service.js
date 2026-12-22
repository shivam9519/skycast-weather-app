const weatherCache = new Map();

const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes
const GEOCODING_URL =
    "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_URL =
    "https://api.open-meteo.com/v1/forecast";

export const getWeatherByCity = async (city) => {

    const cacheKey = city.toLowerCase().trim();

const cachedData = weatherCache.get(cacheKey);

if (
  cachedData &&
  Date.now() - cachedData.timestamp < CACHE_DURATION
) {
  console.log("Returning cached weather data");

  return cachedData.data;
}

    // STEP 1: Find city coordinates

    const geoParams = new URLSearchParams({
        name: city,
        count: "1",
        language: "en",
        format: "json"
    });

    const geoResponse = await fetch(
        `${GEOCODING_URL}?${geoParams}`,
        { signal: AbortSignal.timeout(10000) }
    );

    if (!geoResponse.ok) {
        throw new Error("Geocoding service unavailable");
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
        const error = new Error("City not found");
        error.statusCode = 404;
        throw error;
    }

    const location = geoData.results[0];

    const { latitude, longitude } = location;


    // STEP 2: Fetch weather information

    const weatherParams = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),

        current: [
            "temperature_2m",
            "relative_humidity_2m",
            "apparent_temperature",
            "is_day",
            "precipitation",
            "weather_code",
            "wind_speed_10m"
        ].join(","),

        daily: [
            "weather_code",
            "temperature_2m_max",
            "temperature_2m_min",
            "precipitation_probability_max"
        ].join(","),

        timezone: "auto",
        forecast_days: "5"
    });

    const weatherResponse = await fetch(
        `${WEATHER_URL}?${weatherParams}`,
        { signal: AbortSignal.timeout(10000) }
    );

   if (!weatherResponse.ok) {
  const errorDetails = await weatherResponse.text();

  console.error("Open-Meteo Forecast Error:", {
    status: weatherResponse.status,
    details: errorDetails
  });

  throw new Error("Weather service unavailable");
}

    const weatherData = await weatherResponse.json();


    // STEP 3: Return clean data

    const result = {
  location: {
    name: location.name,
    country: location.country,
    latitude,
    longitude
  },
  current: weatherData.current,
  daily: weatherData.daily
};

weatherCache.set(cacheKey, {
  data: result,
  timestamp: Date.now()
});

return result;
};