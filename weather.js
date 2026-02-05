const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");

// Convert city to coordinates
async function getCoords(city) {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    const data = await res.json();
    return data.results[0];
}

// Fetch weather
async function getWeather(lat, lon, name) {
    const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    );
    const data = await res.json();
    const weather = data.current_weather;

    document.getElementById("location").innerText = name;
    document.getElementById("temperature").innerText = `Temperature: ${weather.temperature} °C`;
    document.getElementById("wind").innerText = `Wind: ${weather.windspeed} km/h`;
    document.getElementById("condition").innerText = `Weather Code: ${weather.weathercode}`;
    document.getElementById("time").innerText = `Time: ${weather.time}`;
    document.getElementById("lat").innerText = `Lat: ${lat}`;
    document.getElementById("lon").innerText = `Lon: ${lon}`;
}

// Search city
searchBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (!city) return;
    const place = await getCoords(city);
    getWeather(place.latitude, place.longitude, place.name);
});

// Auto location on load
navigator.geolocation.getCurrentPosition(pos => {
    const { latitude, longitude } = pos.coords;
    getWeather(latitude, longitude, "Your Location");
});
