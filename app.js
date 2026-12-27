const express = require("express");
const weatherRoutes = require("./routes/weatherRoutes")

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Hello from weather app server side'
    })
})

app.use("/api/weather", weatherRoutes);

module.exports = app;