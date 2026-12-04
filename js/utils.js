// ========================== CONSTANTES  =========================
export const CRITICAL_STOCK  = 5 

export const PLACEHOLDER_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' fill='%23e3f3e6'/%3E%3Cpath d='M13 35c0-13 9-21 22-22 0 13-9 21-22 22z' fill='%232b8a4a'/%3E%3C/svg%3E";

// ======================= Functions =========================
// -------------------------------------------isCriticalStock(plants)
export const isCriticalStock = (plant) => {
    return plant.quantity <= CRITICAL_STOCK
}

// ------------------------------------------formatPrice(price) 
export const formatPrice = (price) => {
    return `${price.toLocaleString('fr-MA', {
       minimumFractionDigits: 2,
       maximumFractionDigits: 2,
    })} DH`
}

// -----------------------------------------escapeHtml(text)
export const escapeHtml = (text) => {
    const div = document.createElement("div")
    div.textContent = text
    return div.innerHTML
}

// ----------------------------------normalizeText(text)
export function normalizeText(text) {
    return text.normalize('NFD').replace(/\p{Diacritic}/gu , "").toLowerCase().trim()
}
