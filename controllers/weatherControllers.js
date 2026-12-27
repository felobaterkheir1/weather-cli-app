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

module.exports = {
  getCurrentWeather,
};