const form = document.getElementById('weatherForm');
const cityInput = document.getElementById('cityInput');
const weatherResult = document.getElementById('weatherResult');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;

  weatherResult.textContent = 'Loading...';

  try {
    const apiKey = 'e10481f43d38920fdfaafc81fcd653bb'; // 
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    if (!response.ok) {
      throw new Error('City not found');
    }
    const data = await response.json();
    displayWeather(data);
  } catch (err) {
    weatherResult.textContent = err.message;
  }
});

function displayWeather(data) {
  const temp = data.main.temp;
  const desc = data.weather[0].description;
  const icon = data.weather[0].icon;

  // Build the content
  const content = `
    <h2>${data.name}</h2>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${desc}">
    <p>${desc}</p>
    <p><strong>${temp}°C</strong></p>
  `;

  // Inject HTML and add fade-in class
  weatherResult.innerHTML = content;

  // Add the fade-in class (re-trigger animation each time)
  weatherResult.classList.remove('fade-in');
  void weatherResult.offsetWidth; // trick to restart animation
  weatherResult.classList.add('fade-in');
}
