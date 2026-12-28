const weatherService = require("../service/weatherService");

const getCurrentWeather = async (req, res, next) => {
  try {
    const city = req.query.q;

    if (!city) {
      const error = new Error("City is required. Use the q query parameter.");
      error.statusCode = 400;
      throw error;
    }

    const weather = await weatherService.getCurrentWeather(city);

    res.status(200).json({
      status: "success",
      data: weather,
    });
  } catch (error) {
    next(error);
  }
};

// Forecasting function for 14 days from weatherapi.com
const getForecast = async (req, res, next) => {
  try {
    const city = req.query.q;
    const days = Number(req.query.days || 3);

    if (!city) {
      const error = new Error("City is required. Use the q query parameter.");
      error.statusCode = 400;
      throw error;
    }

    if (!Number.isInteger(days) || days < 1 || days > 14) {
      const error = new Error("days must be a whole number between 1 and 14.");
      error.statusCode = 400;
      throw error;
    }

    const forecast = await weatherService.getForecast(city, days);

    res.status(200).json({
      status: "success",
      data: forecast,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCurrentWeather,
  getForecast
};