document.getElementById("btn").addEventListener("click", getWeather);

function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("result");

    if (city === "") {
        result.innerHTML = "Please enter a city name.";
        return;
    }

    result.innerHTML = "Loading...";

    // Geocoding API (free)
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
        .then(res => res.json())
        .then(data => {
            if (!data.results) {
                result.innerHTML = "City not found!";
                return;
            }

            const { latitude, longitude, name, country } = data.results[0];

            // Weather API (free)
            fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`)
                .then(res => res.json())
                .then(weather => {
                    const w = weather.current_weather;

                    result.innerHTML = `
                        <div class="fade">
                            <strong>${name}, ${country}</strong><br><br>
                            🌡 Temperature: <b>${w.temperature}°C</b><br>
                            🌬 Wind: ${w.windspeed} km/h<br>
                            🕒 Time: ${w.time}
                        </div>
                    `;
                });
        })
        .catch(() => {
            result.innerHTML = "Error fetching data.";
        });
}
