import './style.css'
import { WeatherAPI } from './api.js';
import { DOM } from './dom.js';
import { Storage } from './storage.js';

const api = new WeatherAPI();

document.addEventListener('DOMContentLoaded', () => {
    // Load favorites
    // Favorites Logic
    let currentCity = null;

    function refreshFavorites() {
        const favorites = Storage.getFavorites();
        DOM.renderFavorites(favorites,
            (city) => loadCityWeather(city),
            (city) => removeFavorite(city)
        );
    }

    refreshFavorites(); // Initial load

    // Search Debounce
    let debounceTimer;
    DOM.elements.cityInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        const query = e.target.value;

        if (query.length < 2) {
            // Hide dropdown
            DOM.renderSearchResults([], () => { });
            return;
        }

        debounceTimer = setTimeout(async () => {
            console.log('Searching for:', query);
            const cities = await api.searchCity(query);
            DOM.renderSearchResults(cities, async (city) => {
                // On City Select
                await loadCityWeather(city);
                // Save to recents/favorites logic here if we want auto-save or adds button
            });
        }, 300);
    });

    async function loadCityWeather(city) {
        currentCity = city;
        console.log("Loading weather for", city.name);
        try {
            const weather = await api.getWeather(city.latitude, city.longitude);
            if (weather) {
                const favorites = Storage.getFavorites();
                const isFav = favorites.some(f => f.name === city.name && f.country === city.country); // Simple check

                DOM.renderCurrentWeather(weather, city, () => toggleFavorite(city), isFav);
                DOM.renderForecast(weather);
                DOM.renderHumidityForecast(weather);
            }
        } catch (e) {
            console.error(e);
        }
    }

    function toggleFavorite(city) {
        let favorites = Storage.getFavorites();
        const index = favorites.findIndex(f => f.name === city.name && f.country === city.country);

        if (index >= 0) {
            favorites.splice(index, 1);
        } else {
            favorites.push(city);
        }

        Storage.saveFavorites(favorites);
        refreshFavorites();

        // Re-render current weather to update star
        loadCityWeather(city);
    }

    function removeFavorite(city) {
        let favorites = Storage.getFavorites();
        const index = favorites.findIndex(f => f.name === city.name && f.country === city.country);
        if (index >= 0) {
            favorites.splice(index, 1);
            Storage.saveFavorites(favorites);
            refreshFavorites();

            // If currently viewing the removed city, update the star
            if (currentCity && currentCity.name === city.name && currentCity.country === city.country) {
                loadCityWeather(currentCity);
            }
        }
    }


    // Wrap input in a container for the dropdown positioning if not already done in HTML
    // We can do this dynamically or assume HTML is correct. 
    // The CSS assumes .search-container wraps input. Let's fix HTML if needed, but for now assuming structure.

});
