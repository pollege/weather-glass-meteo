export class WeatherAPI {
    constructor() {
        this.baseUrl = "https://api.open-meteo.com/v1";
        this.geocodeUrl = "https://geocoding-api.open-meteo.com/v1";
    }

    async searchCity(query) {
        if (!query) return [];
        try {
            const response = await fetch(`${this.geocodeUrl}/search?name=${encodeURIComponent(query)}&count=5&language=it&format=json`);
            const data = await response.json();
            return data.results || [];
        } catch (error) {
            console.error("Error searching city:", error);
            return [];
        }
    }

    async getWeather(lat, lon) {
        try {
            const response = await fetch(`${this.baseUrl}/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day,relative_humidity_2m,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=relative_humidity_2m&timezone=auto`);
            return await response.json();
        } catch (error) {
            console.error("Error fetching weather:", error);
            return null;
        }
    }
}
