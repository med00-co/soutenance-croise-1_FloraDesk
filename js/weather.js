// -----------------------CONSTATNTES ------------------------------
const HOT_TEMP = 35;          
const COLD_TEMP = 5;          
const STRONG_WIND = 40;       

// -------------------------------------------------getWeatherAdvice(temperature, precipitation, windSpeed)
export function getWeatherAdvice(temperature, precipitation, windSpeed){
    //  pluie
    if (precipitation > 0) {
        return "Réduire l'arrosage des plantes en extérieur";
    }
    //  températeur élevée
    if (temperature >= HOT_TEMP) {
        return "Surveiller l'hydratation des plantes (forte chaleur)";
    }
    // froid
    if (temperature <= COLD_TEMP) {
        return "Protéger les plantes sensibles du gel";
    }
    // vent fort 
    if (windSpeed >= STRONG_WIND) {
        return "Surveiller les plantes en pot et les tuteurs";
    }

    return "Conditions favorables pour les plantes"
}
