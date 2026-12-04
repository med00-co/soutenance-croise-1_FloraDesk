import { normalizeText } from "./utils.js";


// -------------------------------------matchesSearch(plant, search)
export function matchesSearch(plant, search) {
    const plantName = normalizeText(plant.name)
    const plantScienName = normalizeText(plant.scientificName)
    const searchN = normalizeText(search)

    return plantName.includes(searchN) || plantScienName.includes(searchN)
}

// ----------------------------mattchesCategory(plant , category)
export function matchesCategory(plant , category) {
    return plant.category === category || category === "all"
}

// -----------------------------compareBySort(sortValue)
export function compareBySort(sortValue) {
    const [sorted , sortedBy] = sortValue.split("-")

    const propertyMap = {
        name: "name" , 
        price: "price", 
        qty : "quantity" ,
    }
    
    const property = propertyMap[sorted]
    return function (a, b){
        let result 

        if(property === "name"){
            result = a[property].localeCompare(b[property] ,"fr" , { sensitivity: "base" })
        }else{
            result = a[property] - b[property]
        }

        return sortedBy === "desc" ?  result * -1 : result

    }
}

// --------------------------------getVisibilitePlants(plants , filters) #method_chaining
export function getVisibilitePlants(plants , filters) {
    return plants
    .filter(p => matchesSearch(p, filters.search))
    .filter((p)=> matchesCategory(p , filters.category))
    .sort(compareBySort(filters.sort))
    
}
