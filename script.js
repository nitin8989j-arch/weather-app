const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

async function checkWeather(city) {
    const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}`);
    const data = await response.json();

    if (!response.ok) {
        alert(data.error.message);
        return;
    }

    document.getElementById("cityName").textContent = data.location.name;
    document.getElementById("temperature").textContent = Math.round(data.current.temp_c) + "°C";
    document.getElementById("humidity").textContent = data.current.humidity + "%";
    document.getElementById("windSpeed").textContent = data.current.wind_kph + " km/h";
    document.getElementById("weatherIcon").src = "https:" + data.current.condition.icon;
}

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) checkWeather(city);
});
cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") searchBtn.click();
});