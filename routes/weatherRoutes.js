const express = require("express");
const weatherController = require("../controllers/weatherControllers");

const router = express.Router();

router.get("/current", weatherController.getCurrentWeather);

router.get("/forecast", weatherController.getForecast);

router.get("/search", (req, res) => {
  // هنوصّل الـcontroller هنا في الخطوة الجاية
});

module.exports = router;