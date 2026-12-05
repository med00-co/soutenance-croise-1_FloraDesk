const PLANTS_CHANGES = "floradesk:plants"

// ----------------------savePlants(plants)
export function savePlants(plants) {
    let plts = JSON.stringify(plants)
    try {
        localStorage.setItem(PLANTS_CHANGES, plts)
    }catch (error){
        throw new Error("Erreur lors de la sauvegarde :", error)
    }
}

// ---------------------getStoredPlants()
export function getStoredPlants(){
    try {
        let data = localStorage.getItem(PLANTS_CHANGES)
        if (!data) return null;
        
        return JSON.parse(data)
    }catch (error) {
        console.log("Erreur lors du chargement :", error)
        return null ;
    }
    
}