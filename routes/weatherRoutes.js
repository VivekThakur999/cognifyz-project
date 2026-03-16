const express = require("express");
const axios = require("axios");

const cache = require("../cache/cache");

const router = express.Router();

const API_KEY = "5ea139c4b93cf1aa615370de7217bee3";

router.get("/weather", async (req, res) => {

    const city = req.query.city || "Mumbai";

    const cachedData = cache.get(city);

    if (cachedData) {

        return res.json(cachedData);

    }

    try {

        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        cache.set(city, response.data);

        res.json(response.data);

    } catch (err) {

        console.log(err.message);

        res.status(500).json({ message: "Weather error" });

    }

});

module.exports = router;