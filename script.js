// --- CONFIGURATION ---
const cityId = '101010100'; // Beijing's City ID
const targetUrl = `https://weatherapi.market.xiaomi.com/wtr-v2/weather?cityId=${cityId}`;
const proxyUrl = 'https://cors-anywhere.herokuapp.com/';
const apiUrl = proxyUrl + targetUrl;

// --- DOM ELEMENT SELECTORS ---
const weatherResultDiv = document.querySelector('#weather-result');
const errorMessageP = document.querySelector('#error-message');
const cityNameH2 = document.querySelector('#city-name');
const descriptionP = document.querySelector('#weather-description');
const temperatureP = document.querySelector('#temperature');

// --- INITIALIZATION ---
// noinspection JSIgnoredPromiseFromCall
getWeather();

/**
 * Fetches and displays the weather data from the API.
 * This is the main function that controls the application.
 */
async function getWeather() {
    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            // Throws an error to be caught by the catch block below.
            // noinspection ExceptionCaughtLocallyJS
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        displayWeather(data);

    } catch (error) {
        // Displays any error message to the user.
        errorMessageP.textContent = `Error: ${error.message}`;
        errorMessageP.classList.remove('hidden');
    }
}

/**
 * Renders the weather data into the HTML document.
 * @param {{realtime: {weather: string, temp: string}, forecast: {city: string}}} data - The full weather data object from the Xiaomi API.
 */
function displayWeather(data) {
    // Extract the necessary data objects from the API response.
    const realtime = data.realtime;
    const forecast = data.forecast;

    // Update the DOM with the extracted data.
    cityNameH2.textContent = forecast.city;
    descriptionP.textContent = realtime.weather;
    temperatureP.textContent = `${realtime.temp}°C`;

    // Make the weather results visible.
    weatherResultDiv.classList.remove('hidden');
}