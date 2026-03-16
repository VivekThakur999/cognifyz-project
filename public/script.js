async function getWeather() {

    const city = document.getElementById("cityInput").value;

    const result = document.getElementById("weatherResult");

    if (city === "") {
        result.innerHTML = "Please enter a city";
        return;
    }

    result.innerHTML = "Loading...";

    try {

        const response = await fetch(`/api/weather?city=${city}`);

        const data = await response.json();

        if (data.cod === "404") {
            result.innerHTML = "City not found";
            return;
        }

        result.innerHTML = `

<h2>${data.name}</h2>
<p><strong>Temperature:</strong> ${data.main.temp} °C</p>
<p><strong>Weather:</strong> ${data.weather[0].description}</p>
<p><strong>Humidity:</strong> ${data.main.humidity}%</p>
<p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
`;

    } catch (error) {

        result.innerHTML = "Error fetching weather data";

    }

}
