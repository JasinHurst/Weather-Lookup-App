const input = document.getElementById("cityInput");
const button = document.getElementById("searchBtn");
const error = document.getElementById("error");
const result = document.getElementById("result");

const getConditionText = (code) => {
    if (code === 0) {
        return "Clear";
    } else if (code === 1 || code === 2 || code === 3) {
        return "Partly cloudy";
    }
};

button.addEventListener("click", async () => {
    const city = input.value.trim().toLowerCase();
    error.textContent = "";

    if (city === "") {
        error.textContent = "Please enter a city name.";
        result.innerHTML = "";
        return;
    }

    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    const geoData = await geoResponse.json();

    if (!geoData.results) {
        error.textContent = "City not found.";
        result.innerHTML = "";
        return;
    }
    const lat = geoData.results[0].latitude;
    const lon = geoData.results[0].longitude;

    const secondResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    const secondData = await secondResponse.json();

    const temp = secondData.current_weather.temperature
    const wind = secondData.current_weather.windspeed
    const code = secondData.current_weather.weathercode
    const condition = getConditionText(code);

    result.innerHTML = `<p>Temperature: ${temp}</p>
                        <p>Wind: ${wind}</p>
                        <p>Condition: ${condition}</p>`;
});