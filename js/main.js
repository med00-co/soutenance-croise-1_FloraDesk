// CONSTANTES =====================================
const PAGES = ["accueil", "inventaire", "ajout"]
const DEFAULT_PAGE = "accueil"

const navs = document.querySelectorAll('a[data-page]')
const sections = document.querySelectorAll('[data-page-section]')

const inventoryError = document.getElementById('inventory-error')
const inventoryLoader = document.getElementById('inventory-loader')

const gridPlants = document.getElementById('plants-grid')
// ================= Import ================
import {  fetchPlants } from "./api.js"
import { SourceData } from "./state.js"
import { createPlantCard } from "./render.js";

// =================================Functions ===================================

// ---------------------------------------------------getPageFromHash()
const getPageFromHash = () => {
    const page = window.location.hash.slice(1)
    return PAGES.includes(page) ? page : DEFAULT_PAGE
}

// -------------------------------------------------showPage(pageName)
const showPage = (pageName) => {
    sections.forEach((sec) => {
        sec.hidden = sec.id !== pageName 
    })
}

// -----------------------------------------------updateActiveLink(pageName)
const updateActiveLink = (pageName) => {
    navs.forEach((link) => {
        if (link.dataset.page === pageName){
            link.setAttribute('aria-current', 'page')
        }else {
            link.removeAttribute('aria-current')
        }
    })
}

// ----------------------------------------------------navigate()
const navigate = () => {
    const curPage = getPageFromHash()
    showPage(curPage)
    updateActiveLink(curPage)
}

// -------------------------------------------------------init()
const init = () => {
    window.addEventListener('hashchange', navigate)
    navigate()
    loadPlants()
}

init()

// ----------------------------------- fetch api --------------------
// ----------------------------------------------------loadPlants()
async function loadPlants () {
     inventoryLoader.hidden = false

     try {
        SourceData.plants = await fetchPlants()
        createCardsPlants(SourceData.plants)
        console.log(SourceData.plants.length)
     } catch (Error) {
        inventoryError.textContent = "une erreur s'est produite"
        inventoryError.hidden = false
     } finally {
        inventoryLoader.hidden = true
     }
}



// --------------------------------------------------------CreateCardsPlants(array)
function createCardsPlants(array) {
    gridPlants.innerHTML = ""
    array.forEach((plant) => {
        gridPlants.appendChild(createPlantCard(plant))
    })
}



