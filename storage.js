export const Storage = {
    saveFavorites(favorites) {
        localStorage.setItem('weather_favorites', JSON.stringify(favorites));
    },

    getFavorites() {
        return JSON.parse(localStorage.getItem('weather_favorites')) || [];
    }
};
