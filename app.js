// Replace 'YOUR_API_KEY' with your actual OpenWeatherMap API key
const API_KEY = '4a3d723873b62a50ae00d73b710f1a21';

const weatherEl = document.getElementById('weather');
const forecastEl = document.getElementById('forecast');
const loadingEl = document.getElementById('loading');
const searchForm = document.getElementById('searchForm');
const cityInput = document.getElementById('cityInput');
const locationBtn = document.getElementById('locationBtn');

function showLoading(show) {
    loadingEl.classList.toggle('hidden', !show);
}

async function getWeather(city) {
    showLoading(true);
    weatherEl.innerHTML = '';
    forecastEl.innerHTML = '';
    try {
        const weatherRes = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
        );
        const weatherData = await weatherRes.json();
        if (weatherData.cod !== 200) throw new Error(weatherData.message);

        displayWeather(weatherData);

        const forecastRes = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
        );
        const forecastData = await forecastRes.json();
        displayForecast(forecastData);

    } catch (err) {
        weatherEl.innerHTML = `<p>Error: ${err.message}</p>`;
    } finally {
        showLoading(false);
    }
}

function displayWeather(data) {
    weatherEl.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="weather">
        <p>${data.weather[0].main} - ${data.weather[0].description}</p>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind: ${data.wind.speed} m/s</p>
    `;
}

function displayForecast(data) {
    // Get forecast for next 3 days at noon
    const days = [];
    const now = new Date();
    for (let i = 1; i <= 3; i++) {
        const target = new Date(now);
        target.setDate(now.getDate() + i);
        target.setHours(12, 0, 0, 0);

        const forecastItem = data.list.find(item => {
            const dt = new Date(item.dt * 1000);
            return dt.getDate() === target.getDate() && dt.getHours() === 12;
        });
        if (forecastItem) days.push(forecastItem);
    }

    forecastEl.innerHTML = days.map(day => {
        const dt = new Date(day.dt * 1000);
        return `<div class="forecast-day">
            <div>${dt.toLocaleDateString()}</div>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png" alt="weather">
            <div>${day.weather[0].main}</div>
            <div>${day.main.temp}°C</div>
        </div>`;
    }).join('');
}

searchForm.addEventListener('submit', e => {
    e.preventDefault();
    if (cityInput.value.trim()) {
        getWeather(cityInput.value.trim());
    }
});

locationBtn.addEventListener('click', () => {
    if ("geolocation" in navigator) {
        showLoading(true);
        navigator.geolocation.getCurrentPosition(pos => {
            const { latitude, longitude } = pos.coords;
            fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`
            )
                .then(res => res.json())
                .then(data => {
                    displayWeather(data);
                    return fetch(
                        `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`
                    );
                })
                .then(res => res.json())
                .then(data => displayForecast(data))
                .catch(err => {
                    weatherEl.innerHTML = `<p>Error: ${err.message}</p>`;
                })
                .finally(() => {
                    showLoading(false);
                });
        }, err => {
            weatherEl.innerHTML = `<p>Location error: ${err.message}</p>`;
            showLoading(false);
        });
    } else {
        weatherEl.innerHTML = "<p>Geolocation not supported.</p>";
    }
});