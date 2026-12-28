const BASE_URL = "https://api.weatherapi.com/v1";

const getCurrentWeather = async (city) => {
  const apiKey = process.env.WEATHER_API_KEY;

  if (!apiKey) {
    const error = new Error("WEATHER_API_KEY is missing from .env");
    error.statusCode = 500;
    throw error;
  }

  const url = new URL(`${BASE_URL}/current.json`);
  url.searchParams.set("key", apiKey);
  url.searchParams.set("q", city);

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    const error = new Error(
      data.error?.message || "WeatherAPI request failed"
    );
    error.statusCode = response.status;
    throw error;
  }

  return data;
};

// Forecating Function for 14 days from weatherapi.com
const getForecast = async (city, days) => {
  const apiKey = process.env.WEATHER_API_KEY;

  if (!apiKey) {
    const error = new Error("WEATHER_API_KEY is missing from .env");
    error.statusCode = 500;
    throw error;
  }

  const url = new URL(`${BASE_URL}/forecast.json`);
  url.searchParams.set("key", apiKey);
  url.searchParams.set("q", city);
  url.searchParams.set("days", days);

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    const error = new Error(
      data.error?.message || "WeatherAPI request failed"
    );
    error.statusCode = response.status;
    throw error;
  }

  return data;
};

module.exports = {
  getCurrentWeather,
  getForecast
};