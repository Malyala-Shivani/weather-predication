
const API_KEY = "926838d0f9a1413caad90851262711";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {

    const city = cityInput.value.trim();
    const message = document.getElementById("message");
    const weatherInfo = document.getElementById("weatherInfo");

    if (city === "") {
        message.textContent = "Please enter a city name!";
        return;
    }

    message.textContent = "Loading weather...";
    weatherInfo.style.display = "none";
    searchBtn.disabled = true;

    try {

        const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=yes`;

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || "Unable to fetch weather.");
        }

        // Location details
        document.getElementById("cityName").textContent =
            data.location.name;

        document.getElementById("country").textContent =
            data.location.country;

        // Temperature
        document.getElementById("temperature").textContent =
            `${data.current.temp_c}°C`;

        // Weather condition
        document.getElementById("condition").textContent =
            data.current.condition.text;

        // Weather icon
        document.getElementById("weatherIcon").src =
            "https:" + data.current.condition.icon;

        // Other weather details
        document.getElementById("humidity").textContent =
            data.current.humidity + "%";

        document.getElementById("wind").textContent =
            data.current.wind_kph + " km/h";

        document.getElementById("feelsLike").textContent =
            data.current.feelslike_c + "°C";

        document.getElementById("uv").textContent =
            data.current.uv;

        document.getElementById("updated").textContent =
            "Last updated: " + data.current.last_updated;

        weatherInfo.style.display = "block";
        message.textContent = "";

    } catch (error) {

        message.textContent = error.message;
        weatherInfo.style.display = "none";

    } finally {
        searchBtn.disabled = false;
    }
}

// Load default city when the website opens
cityInput.value = "London";
getWeather();
