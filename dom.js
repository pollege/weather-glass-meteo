export const DOM = {
    elements: {
        cityInput: document.querySelector('#city-input'),
        searchBtn: document.querySelector('#search-btn'),
        weatherContainer: document.querySelector('#weather-container'),
        forecastContainer: document.querySelector('#forecast-container'),
        favoritesList: document.querySelector('#favorites-list')
    },

    renderSearchResults(results, onSelect) {
        const container = document.querySelector('.search-results') || this.createSearchResultsContainer();
        container.innerHTML = '';

        if (results.length === 0) {
            container.classList.remove('show');
            return;
        }

        results.forEach(city => {
            const li = document.createElement('li');
            li.textContent = `${city.name}, ${city.country} ${city.admin1 ? `(${city.admin1})` : ''}`;
            li.addEventListener('click', () => {
                onSelect(city);
                container.classList.remove('show');
            });
            container.appendChild(li);
        });

        container.classList.add('show');
    },

    createSearchResultsContainer() {
        const container = document.createElement('ul');
        container.className = 'search-results glass-panel';
        const searchBox = document.querySelector('.search-container'); // Assuming wrapped in container
        if (searchBox) searchBox.appendChild(container);
        return container;
    },

    getWeatherEmoji(code) {
        if (code === 0) return '☀️';
        if (code <= 3) return '⛅';
        if (code <= 48) return '🌫';
        if (code <= 67) return '🌧';
        if (code <= 77) return '❄️';
        if (code <= 82) return '🌦';
        if (code <= 99) return '⛈';
        return '❓';
    },

    renderCurrentWeather(data, cityInfo, onFavoriteToggle, isFavorite) {
        const { elements } = this;
        const current = data.current;

        elements.cityInput.value = ''; // Clear input

        const cityNameEl = document.getElementById('city-name');
        cityNameEl.innerHTML = `${cityInfo.name} <span class="fav-toggle" style="cursor:pointer; font-size:1.5rem;">${isFavorite ? '★' : '☆'}</span>`;

        cityNameEl.querySelector('.fav-toggle').addEventListener('click', () => {
            onFavoriteToggle(cityInfo);
        });

        document.getElementById('weather-desc').textContent = this.getWeatherEmoji(current.weather_code);

        // Update temp
        const tempDiv = document.querySelector('#weather-container div:last-child');
        if (tempDiv) {
            tempDiv.innerHTML = `
            <div>${Math.round(current.temperature_2m)}°C</div>
            <div style="font-size: 1.2rem; opacity: 0.8; margin-top: 0.5rem;">
                💧 Umidità: ${current.relative_humidity_2m}%
            </div>
        `;
        }
    },

    renderForecast(data) {
        const container = document.getElementById('forecast-container');
        container.innerHTML = '<h3>Meteo 7 Giorni</h3>';

        const daily = data.daily;
        const scrollContainer = document.createElement('div');
        scrollContainer.style.display = 'flex';
        scrollContainer.style.gap = '1rem';
        scrollContainer.style.marginTop = '1rem';
        scrollContainer.style.width = '100%';
        scrollContainer.style.justifyContent = 'space-between';

        for (let i = 0; i < daily.time.length; i++) {
            const date = new Date(daily.time[i]);
            // Day Name + Number/Month
            const dayStr = date.toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'numeric' });

            const max = Math.round(daily.temperature_2m_max[i]);
            const min = Math.round(daily.temperature_2m_min[i]);
            const code = daily.weather_code[i];

            const card = document.createElement('div');
            card.className = 'forecast-card';
            card.innerHTML = `
                <div style="font-weight: 500;">${dayStr}</div>
                <div class="weather-icon" style="font-size: 2rem;">${this.getWeatherEmoji(code)}</div>
                <div style="font-weight: bold;">${max}° <span style="opacity:0.7">/ ${min}°</span></div>
            `;
            scrollContainer.appendChild(card);
        }
        container.innerHTML = ''; // Clear header trick if we want cleaner Dom
        // Re-adding header would be:
        const title = document.createElement('h3');
        title.textContent = 'Temperature 7 Giorni';
        title.style.marginBottom = '1rem';
        title.style.width = '100%';

        // Actually since container is flex row, we need a wrapper if we want a title above cards. 
        // Or simpler: The container IS the flex row (as per CSS). 
        // Let's wrap cards in the container directly to match the CSS 'display: flex'.
        // BUT the user asked for cards.
        // My CSS for #forecast-container is display:flex. So it can't have a Block H3 child easily without breaking flex layout of children.
        // I should probably move the display:flex to a wrapper or remove H3 from inside or rely on a parent wrapper.
        // Given existing HTML structure, let's just append cards directly to the container which is a flex row.
        // We will remove the H3 from inside or place it outside in HTML. 
        // For now, I'll just render cards.

        container.innerHTML = '';
        scrollContainer.style.marginTop = '0'; // reset
        // To be safe with my previous CSS change (id forecast-container is flex), I should just append cards directly to container.

        for (let i = 0; i < daily.time.length; i++) {
            const date = new Date(daily.time[i]);
            const dayStr = date.toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'numeric' });
            const max = Math.round(daily.temperature_2m_max[i]);
            const min = Math.round(daily.temperature_2m_min[i]);
            const code = daily.weather_code[i];

            const card = document.createElement('div');
            card.className = 'forecast-card';
            card.innerHTML = `
                <div style="font-weight: 500; font-size: 0.9rem;">${dayStr}</div>
                <div style="font-size: 2rem; margin: 0.5rem 0;">${this.getWeatherEmoji(code)}</div>
                <div style="font-weight: bold;">${max}° <span style="opacity:0.7">/ ${min}°</span></div>
            `;
            container.appendChild(card);
        }
    },

    renderHumidityForecast(data) {
        const container = document.getElementById('humidity-container');
        if (!container) return;
        container.innerHTML = '';

        const daily = data.daily;
        const hourly = data.hourly;

        // We have 7 days. Hourly data comes in 24 * 7 (plus potentially more).
        // Strategy: Pick 12:00 PM for each day.

        for (let i = 0; i < daily.time.length; i++) {
            const dateStr = daily.time[i]; // "YYYY-MM-DD"
            // Find index in hourly.time that matches "YYYY-MM-DDT12:00"
            const noonIndex = hourly.time.findIndex(t => t.startsWith(dateStr) && t.includes("12:00"));
            // Fallback to i * 24 + 12 if exact match fail (simplified)
            const indexToUse = noonIndex !== -1 ? noonIndex : (i * 24 + 12);

            let hum = 0;
            if (hourly.relative_humidity_2m[indexToUse] !== undefined) {
                hum = hourly.relative_humidity_2m[indexToUse];
            }

            const date = new Date(dateStr);
            const dayStr = date.toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'numeric' });

            const card = document.createElement('div');
            card.className = 'forecast-card';
            // Visual style same as temp but with drops
            card.innerHTML = `
                <div style="font-weight: 500; font-size: 0.9rem;">${dayStr}</div>
                <div style="font-size: 2rem; margin: 0.5rem 0;">💧</div>
                <div style="font-weight: bold;">${hum}%</div>
             `;
            container.appendChild(card);
        }
    },

    renderFavorites(favorites, onSelect, onRemove) {
        const list = document.getElementById('favorites-list');
        list.innerHTML = '';
        favorites.forEach(city => {
            const li = document.createElement('li');
            li.innerHTML = `<span>${city.name}</span> <button class="remove-btn">×</button>`;

            // FIX: Attach click event to the entire LI element, not just the SPAN
            li.addEventListener('click', () => onSelect(city));

            li.querySelector('.remove-btn').addEventListener('click', (e) => {
                e.stopPropagation(); // Stops the click from bubbling up to the LI
                onRemove(city);
            });
            list.appendChild(li);
        });
    }
};
