// --- TYPE DEFINITIONS ---
interface RealtimeWeather {
    weather: string;
    temp: string;
}

interface ForecastInfo {
    city: string;
}

interface WeatherData {
    realtime: RealtimeWeather;
    forecast: ForecastInfo;
}

// --- CONFIGURATION ---
const cityId = '101010100'; // Beijing
const targetUrl = `https://weatherapi.market.xiaomi.com/wtr-v2/weather?cityId=${cityId}`;
const proxyUrl = 'https://cors-anywhere.herokuapp.com/'; // CORS proxy for local development
const apiUrl = proxyUrl + targetUrl;

// --- DOM ELEMENTS ---
const weatherResultDiv = document.querySelector<HTMLDivElement>('#weather-result');
const errorMessageP = document.querySelector<HTMLParagraphElement>('#error-message');
const cityNameH2 = document.querySelector<HTMLHeadingElement>('#city-name');
const descriptionP = document.querySelector<HTMLParagraphElement>('#weather-description');
const temperatureP = document.querySelector<HTMLParagraphElement>('#temperature');

// --- INITIALIZATION ---
// noinspection JSIgnoredPromiseFromCall
getWeather();

/**
 * Main function to fetch and render weather data.
 */
async function getWeather() {
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            // noinspection ExceptionCaughtLocallyJS
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: WeatherData = await response.json();
        displayWeather(data);
    } catch (error) {
        if (errorMessageP) {
            errorMessageP.textContent = `Error: ${(error as Error).message}`;
            errorMessageP.classList.remove('hidden');
        }
    }
}

/**
 * Renders the weather data into the DOM.
 * @param data The structured weather data from the API.
 */
function displayWeather(data: WeatherData) {
    const { realtime, forecast } = data; // Destructuring for cleaner access

    if (cityNameH2 && descriptionP && temperatureP && weatherResultDiv) {
        cityNameH2.textContent = forecast.city;
        descriptionP.textContent = realtime.weather;
        temperatureP.textContent = `${realtime.temp}°C`;
        weatherResultDiv.classList.remove('hidden');
    }
}