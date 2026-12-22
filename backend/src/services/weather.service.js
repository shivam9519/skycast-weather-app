const WEATHER_API_URL = "https://api.weatherapi.com/v1/forecast.json";

const getWeatherCode = (condition) => {
  const text = condition.toLowerCase();

  if (text.includes("thunder")) return 95;
  if (text.includes("snow") || text.includes("sleet")) return 71;
  if (text.includes("rain") || text.includes("drizzle")) return 61;
  if (text.includes("fog") || text.includes("mist")) return 45;
  if (text.includes("clear") || text.includes("sunny")) return 0;
  if (text.includes("cloud") || text.includes("overcast")) return 3;

  return 2;
};

export const getWeatherByCity = async (city) => {
  const apiKey = process.env.WEATHER_API_KEY;

  if (!apiKey) {
    throw new Error("Weather API key is missing");
  }

  const params = new URLSearchParams({
    key: apiKey,
    q: city,
    days: "3",
    aqi: "no",
    alerts: "no"
  });

  const response = await fetch(
    `${WEATHER_API_URL}?${params}`,
    { signal: AbortSignal.timeout(10000) }
  );

  const result = await response.json();

  if (!response.ok) {
    console.error("WeatherAPI Error:", result.error);

    const error = new Error(
      result.error?.message || "Weather service unavailable"
    );

    if (result.error?.code === 1006) {
      error.statusCode = 404;
    }

    throw error;
  }

  const { location, current, forecast } = result;

  return {
    location: {
      name: location.name,
      country: location.country,
      latitude: location.lat,
      longitude: location.lon
    },

    current: {
      temperature_2m: current.temp_c,
      relative_humidity_2m: current.humidity,
      apparent_temperature: current.feelslike_c,
      is_day: current.is_day,
      precipitation: current.precip_mm,
      weather_code: getWeatherCode(current.condition.text),
      wind_speed_10m: current.wind_kph
    },

    daily: {
      time: forecast.forecastday.map(day => day.date),

      weather_code: forecast.forecastday.map(
        day => getWeatherCode(day.day.condition.text)
      ),

      temperature_2m_max: forecast.forecastday.map(
        day => day.day.maxtemp_c
      ),

      temperature_2m_min: forecast.forecastday.map(
        day => day.day.mintemp_c
      ),

      precipitation_probability_max: forecast.forecastday.map(
        day => day.day.daily_chance_of_rain
      )
    }
  };
};