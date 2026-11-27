// STEP 1: Get HTML elements

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");

const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("weather-description");
const weatherIcon = document.getElementById("weather-icon");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feels-like");

const weatherCard = document.getElementById("weather-card");
const statusMessage = document.getElementById("status");
const lastUpdated = document.getElementById("last-updated");


// STEP 2: Get city coordinates

async function getCityCoordinates(city) {

    const url = https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to find city.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please check the spelling.");
    }

    return data.results[0];
}


// STEP 3: Get weather information

async function getWeather(latitude, longitude) {

    const url = https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=auto;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to fetch weather data.");
    }

    const data = await response.json();

    return data.current;
}


// STEP 4: Display weather information

function displayWeather(city, country, current) {

    cityName.textContent = country
        ? ${city}, ${country}
        : city;

    temperature.textContent = current.temperature_2m;

    humidity.textContent =
        current.relative_humidity_2m + "%";

    wind.textContent =
        current.wind_speed_10m + " km/h";

    feelsLike.textContent =
        current.apparent_temperature + "°C";


    const weatherDescriptions = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Foggy",
        48: "Foggy",
        51: "Light Drizzle",
        53: "Moderate Drizzle",
        55: "Heavy Drizzle",
        61: "Light Rain",
        63: "Moderate Rain",
        65: "Heavy Rain",
        71: "Light Snow",
        73: "Moderate Snow",
        75: "Heavy Snow",
        80: "Rain Showers",
        81: "Moderate Rain Showers",
        82: "Heavy Rain Showers",
        95: "Thunderstorm",
        96: "Thunderstorm with Hail",
        99: "Thunderstorm with Heavy Hail"
    };
    const weatherIcons = {
        0: "☀️",
        1: "🌤️",
        2: "⛅",
        3: "☁️",
        45: "🌫️",
        48: "🌫️",
        51: "🌦️",
        53: "🌦️",
        55: "🌧️",
        61: "🌧️",
        63: "🌧️",
        65: "🌧️",
        71: "🌨️",
        73: "❄️",
        75: "❄️",
        80: "🌦️",
        81: "🌧️",
        82: "🌧️",
        95: "⛈️",
        96: "⛈️",
        99: "⛈️"
    };

weatherIcon.textContent =
    weatherIcons[current.weather_code] || "🌡️";


    description.textContent =
        weatherDescriptions[current.weather_code] ||
        "Weather information unavailable";

    weatherCard.hidden = false;
    const now = new Date();

lastUpdated.textContent =
    "Last updated: " + now.toLocaleTimeString();
    description.textContent =
    weatherDescriptions[current.weather_code] ||
    "Weather information unavailable";
}


// STEP 5: Load weather for a city

async function loadWeather(city) {

    try {

        statusMessage.textContent = "Loading weather...";
        statusMessage.classList.remove("error");
        statusMessage.classList.add("loading");
        searchButton.disabled = true;

        // Get city coordinates

        const location = await getCityCoordinates(city);

        // Get weather using coordinates

        const current = await getWeather(
            location.latitude,
            location.longitude
        );

        // Display the weather

        displayWeather(
            location.name,
            location.country,
            current
        );

        statusMessage.textContent =
            "Weather updated successfully!";

    } catch (error) {

    if (error instanceof TypeError) {
        statusMessage.textContent =
            "Network error! Please check your internet connection.";
    } else {
        statusMessage.textContent = error.message;
    }

    statusMessage.classList.add("error");

    console.log("Error:", error);

    } finally {

        searchButton.disabled = false;
        statusMessage.classList.remove("loading");
    }

}


// STEP 6: Handle search form submission

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        statusMessage.textContent = "Please enter a city name.";
        statusMessage.classList.add("error");
        return;
    }

    loadWeather(city);

});


// STEP 7: Load Bengaluru weather when website opens

loadWeather("Bengaluru");
