// CONSTANTES =====================================
const PAGES = ["accueil", "inventaire", "ajout"]
const DEFAULT_PAGE = "accueil"

const navs = document.querySelectorAll('a[data-page]')
const sections = document.querySelectorAll('[data-page-section]')

const inventoryError = document.getElementById('inventory-error')
const inventoryLoader = document.getElementById('inventory-loader')

const gridPlants = document.getElementById('plants-grid')
// ================= Import ================
import {  fetchPlants,  } from "./api.js"
import { SourceData, } from "./state.js"
import { renderPlants, renderKpis, readFormValues , showFormErrors } from "./render.js";
import { calculateKpis } from "./kpis.js";
import { buildPlant , addPlant , isFormValid, removePlant,  } from "./crud.js"
import { validerForm } from "./validation.js"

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
    document.getElementById('plant-form').addEventListener('submit' , handleFormSubmit)
    gridPlants.addEventListener('click', handleGridClick)
}

init()

// ----------------------------------- fetch api --------------------
// ----------------------------------------------------loadPlants()
async function loadPlants () {
     inventoryLoader.hidden = false

     try {
        SourceData.plants = await fetchPlants()
        dry()

        console.log(SourceData.plants.length)
     } catch (error) {
        inventoryError.textContent = "une erreur s'est produite"
        inventoryError.hidden = false
        console.error(`erreur: ${error}`)
     } finally {
        inventoryLoader.hidden = true
     }
}


//  ---------------------------------add plant ---------------------------
// ---------------------------------handleFormSubmit(event)
function handleFormSubmit(event) {
    event.preventDefault()
    const form = document.getElementById('plant-form')
    const formObject = readFormValues()
    const erreurs = validerForm(formObject)
    showFormErrors(erreurs)
    if (!isFormValid(erreurs)) return ;
    else {
        const plant = buildPlant(formObject)
        addPlant(plant)
        dry()
    }
    form.reset()
    window.location.hash = '#inventaire'

}

// ============================= DRY===============
function dry(){
    renderPlants(SourceData.plants)                
    renderKpis(calculateKpis(SourceData.plants))   
}                                                  
// =================================================

// -----------------------------------modifier and supprimer plant ---------------


// ---------------------------------------------handleGridClick(event)
function handleGridClick(event) {
    const btn = event.target.closest('button[data-action]')
    if(!btn) return ;
    const btnAction = btn.dataset.action
    const btnId = btn.dataset.id

    const plantName = SourceData.plants.find(p => p.id === btnId).name
    
    if(btnAction === "delete"){
        const confirmation = confirm(`Voulez-vous de supprimer la plante ${plantName}?`)
        if(confirmation){
            removePlant(btnId)
            dry()
        }
    }

}

