const button = document.getElementById("getWeather");
const result = document.getElementById("result");

button.addEventListener("click", () => {
  const city = document.getElementById("cityInput").value;

  if (!city) {
    result.textContent = "Please enter a city name";
    return;
  }

  const apiKey = "cb229cc425317874b480e3bed35a9f7e";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod !== 200) {
        result.textContent = "City not found";
        return;
      }

      result.innerHTML = `
        <p>City: ${data.name}</p>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Weather: ${data.weather[0].description}</p>
      `;
    })
    .catch(error => {
      result.textContent = "Error fetching weather data";
    });
});
