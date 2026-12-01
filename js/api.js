// ==================== STATE =========================
export const PLANTS_API = 'http://localhost:3000/plants'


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