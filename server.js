const express = require("express");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const weatherRoutes = require("./routes/weatherRoutes");

const app = express();

connectDB();

app.use(express.json());
app.use(express.static("public"));

app.use(morgan("dev"));

const limiter = rateLimit({
    windowMs: 60 * 1000,
    max: 10
});

app.use("/api", limiter);

app.use("/api", authRoutes);
app.use("/api", weatherRoutes);

app.get("/", (req, res) => {
    res.send("Cognifyz Weather App Running");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});