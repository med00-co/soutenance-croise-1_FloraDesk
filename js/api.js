// ==================== STATE =========================
export const PLANTS_API = 'http://localhost:3000/plants'

export const GEOCODING_API = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API   = "https://api.open-meteo.com/v1/forecast";

// ===================== FUNCTIONS ======================
// --------------------------------------fetchPlants()
export const fetchPlants = async () => {
      
        const response = await fetch(PLANTS_API)
        
        if(!response.ok){
            throw new Error ('error '+ response.status)
        }

        const data = await response.json()
        return data

      
}

// ------------------------- Weather -------------------------------
// ------------------------------------fetchCoordinates(city)
export async function fetchCoordinates(city) {
    const url = `${GEOCODING_API}?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`

    const response = await fetch(url)
    if(!response.ok){
        throw new Error("Error lors de la récupération des coordonnéés")
    }
    const data = await response.json()

    if(! data.results || data.results.length === 0){
        throw new Error("Ville introuvable")
    }

    const result = data.results[0]

    return {
        name: result.name,
        latitude : result.latitude,
        longitude: result.longitude,
    }
       
}

// -------------------------------------------fetchWeather(latitude , longitude)
export async function fetchWeather(latitude, longitude) {
    const url = `${WEATHER_API}?latitude=${latitude}&longitude=${longitude}` +
                `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,precipitation` +
                `&timezone=auto`;
    const response = await fetch(url)
    if(!response.ok) {
        throw new Error('Erreur lors la récupération de la météo')
    }
    const data = await response.json()

    return {
        current: data.current ,
        current_units: data.current_units
    };
}
