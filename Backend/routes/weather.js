const express = require("express");
const axios = require("axios");
const router = express.Router();

router.get("/", async (req, res) => {
  const { city } = req.query;
  console.log("🌦 Weather route hit:", city); // Debug

  if (!city) return res.status(400).json({ error: "City required" });

  try {
    const key = process.env.OPENWEATHER_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&units=metric&appid=${key}`;
    const response = await axios.get(url);

    if (!response.data?.main || !response.data?.weather) {
      throw new Error("Incomplete weather data");
    }

    const { main, weather, name } = response.data;
    res.json({
      city: name,
      temperature: main.temp,
      feels_like: main.feels_like,
      description: weather[0].description,
    });
  } catch (err) {
    console.error("🌧 Weather API error:", err.response?.data || err.message);
    res.status(500).json({
      error:
        "Unable to fetch weather data. Please check city name or try again later.",
    });
  }
});

module.exports = router;
