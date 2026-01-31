const apiKey = "bfab3a1e001e9066e6042e6bb655e0b4";
// ⚠️ If error persists, key is not active yet

function showWeather(data) {
  document.getElementById("weather").classList.remove("hidden");

  document.getElementById("city").innerText =
    `${data.name}, ${data.sys.country}`;

  document.getElementById("temperature").innerText =
    `🌡️ Temperature: ${data.main.temp}°C`;

  document.getElementById("condition").innerText =
    `☁️ Condition: ${data.weather[0].description}`;

  document.getElementById("humidity").innerText =
    `💧 Humidity: ${data.main.humidity}%`;

  document.getElementById("wind").innerText =
    `🌬️ Wind Speed: ${data.wind.speed} m/s`;
}

function getWeatherByCity() {
  const city = document.getElementById("cityInput").value.trim();

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
  )
    .then(response => response.json())
    .then(data => {
      if (data.cod === 401) {
        alert("Invalid or inactive API key. Please wait or regenerate the key.");
        return;
      }

      if (data.cod === "404") {
        alert("City not found. Please check spelling.");
        return;
      }

      showWeather(data);
    })
    .catch(() => {
      alert("Network error. Please try again later.");
    });
}

function getWeatherByLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    position => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
      )
        .then(response => response.json())
        .then(data => {
          if (data.cod === 401) {
            alert("Invalid or inactive API key.");
            return;
          }

          showWeather(data);
        });
    },
    () => {
      alert("Location access denied");
    }
  );
}
