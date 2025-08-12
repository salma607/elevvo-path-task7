// Replace with your OpenWeatherMap API Key
const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';
const CITY = 'Ankara';

function getDayName(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('tr-TR', { weekday: 'long' });
}

function getWeatherIcon(iconCode) {
  // Simple text icons; for real app, use iconCode from API
  switch (iconCode) {
    case '01d': return '☀️';
    case '02d': return '🌤️';
    case '03d': return '☁️';
    case '09d': return '🌧️';
    case '10d': return '🌦️';
    case '11d': return '🌩️';
    case '13d': return '❄️';
    case '50d': return '🌫️';
    default: return '☁️';
  }
}

// Fetch weather data
async function fetchWeather() {
  try {
    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric&lang=tr`
    );
    const data = res.data;
    document.getElementById('weather-temp').textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById('weather-location').textContent = `${data.name}/${data.sys.country}`;
    document.getElementById('weather-desc').textContent = data.weather[0].description;
    document.getElementById('weather-icon').textContent = getWeatherIcon(data.weather[0].icon);
    document.getElementById('weather-updated').textContent = `Updated: ${new Date().toLocaleString()}`;
    document.getElementById('weather-date').textContent = new Date().toLocaleDateString('tr-TR');
    document.getElementById('weather-day').textContent = getDayName(new Date());
    document.getElementById('weather-time').textContent = new Date().toLocaleTimeString('tr-TR');
    document.getElementById('weather-wind').textContent = `${data.wind.speed} km/h`;
    document.getElementById('weather-humidity').textContent = `${data.main.humidity} %`;
    document.getElementById('weather-rain').textContent = `${data.rain?.['1h'] ?? 0} mm`;

    // For demo, use static forecast. You can extend to fetch 5-day forecast with OpenWeatherMap's /forecast endpoint.
    const forecastDays = [
      { day: 'Çarşamba', temp: 24, icon: '03d' },
      { day: 'Perşembe', temp: 24, icon: '09d' },
      { day: 'Cuma', temp: 24, icon: '02d' },
      { day: 'Cumartesi', temp: 24, icon: '01d' },
      { day: 'Pazar', temp: 24, icon: '01d' },
      { day: 'Pazartesi', temp: 24, icon: '13d' },
      { day: 'Salı', temp: 24, icon: '50d' },
    ];
    document.getElementById('forecast').innerHTML = forecastDays.map(day =>
      `<div class="bg-white bg-opacity-20 rounded-xl w-24 h-32 flex flex-col items-center justify-center text-white shadow">
         <div class="text-lg">${day.temp}°C</div>
         <div class="text-2xl mt-2 mb-2">${getWeatherIcon(day.icon)}</div>
         <div class="text-xs">${day.day}</div>
       </div>`
    ).join('');
  } catch (err) {
    alert('Weather fetch error');
  }
}

// Air quality (static demo, extend with real API as needed)
function setAirQuality() {
  document.getElementById('aq-location').textContent = "Istanbul, Türkiye";
  document.getElementById('aq-co').textContent = "347";
  document.getElementById('aq-o3').textContent = "27";
  document.getElementById('aq-no2').textContent = "31";
  document.getElementById('aq-quality').textContent = "1/6 İyi";
  document.getElementById('aq-uv').textContent = "1/10 Düşük";
}

fetchWeather();
setAirQuality();