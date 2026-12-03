
import { SourceData } from "./state.js";
// ---------------------------------------buildPlant(formObject)
export function buildPlant(formObject) {
    const newPlant = {};
    newPlant.id = `plt-${Date.now()}`
    newPlant.name = formObject.nom 
    newPlant.scientificName = formObject.scientificName

    newPlant.category = formObject.categorie
    newPlant.exposition = formObject.exposition
    newPlant.watering = formObject.watering

    newPlant.quantity = Number(formObject.quantite)
    newPlant.price = Number(formObject.prix)
    newPlant.image = formObject.image ? formObject.image : ""

    return newPlant

}

// -------------------------------------addPlant(plant)
export function addPlant(plant){
    SourceData.plants.unshift(plant)
}

// ----------------------------------isFormValid(erreurs)
export function isFormValid(erreurs) {
    return Object.values(erreurs).every(message => message === "");
}

// ------------------------------modifie /delete ----------------
// --------------------------------removePlant(id)
export function removePlant (id) {
    SourceData.plants = SourceData.plants.filter((plant) => plant.id !== id )
}

// ---------------------------------updatePlant(id, formObject)
export function updatePlant(id, formObject) {
    const index = SourceData.plants.findIndex(p => p.id === id)
    if (index === -1 ) return ;
    
    const plantUpdated = buildPlant(formObject)
    plantUpdated.id = id

    SourceData.plants[index] = plantUpdated
}








