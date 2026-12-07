// CONSTANTES =====================================
const PAGES = ["accueil", "inventaire", "ajout"]
const DEFAULT_PAGE = "accueil"

const navs = document.querySelectorAll('a[data-page]')
const sections = document.querySelectorAll('[data-page-section]')

const inventoryError = document.getElementById('inventory-error')
const inventoryLoader = document.getElementById('inventory-loader')

const gridPlants = document.getElementById('plants-grid')

let previousPage = getPageFromHash();

let plantToDeleteId = null
// ================= Import ================
import {  fetchCoordinates, fetchPlants, fetchWeather,  } from "./api.js"
import { changers, SourceData, } from "./state.js"
import { renderPlants, renderKpis, readFormValues , showFormErrors, fillForm, 
    setFormMode, resetFormMode, clearWeatherError, setWeatherLoading, renderWeather,
     showWeatherError, fillCategoryOptions, 
     openDeleteDialog,
     closeDeleteDialog} from "./render.js";
import { calculateKpis } from "./kpis.js";
import { buildPlant , addPlant , isFormValid, removePlant, updatePlant,  } from "./crud.js"
import { validerForm } from "./validation.js"
import { getWeatherAdvice } from "./weather.js"
import { getVisibilitePlants } from "./filters.js"

import { savePlants, getStoredPlants } from "./storage.js"

// =================================Functions ===================================

// ---------------------------------------------------getPageFromHash()
function getPageFromHash  ()  {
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
    const curPage = getPageFromHash();

    //  quitter la page d'ajout 
    if (previousPage === "ajout" && curPage !== "ajout") {
        resetFormMode();     
    }

    showPage(curPage);
    updateActiveLink(curPage);

    previousPage = curPage;  
};

// -------------------------------------------------------init()
const init = () => {
    window.addEventListener('hashchange', navigate)
    navigate()
    loadPlants()
    document.getElementById('plant-form').addEventListener('submit' , handleFormSubmit)
    gridPlants.addEventListener('click', handleGridClick)
    document.getElementById('cancel-btn').addEventListener('click', handleCancel)
    document.getElementById('weather-btn').addEventListener('click', handleWeatherSearch)

    document.getElementById('search').addEventListener('input', handleFiltersChange)
    document.getElementById('category').addEventListener('change', handleFiltersChange)
    document.getElementById('sort').addEventListener('change', handleFiltersChange)

    document.getElementById('city').addEventListener('keydown', (e)=>{
        if (e.key === "Enter") handleWeatherSearch()
        
    })

    // ----------pop up
    document.getElementById('delete-confirm-btn').addEventListener('click', handleDeleteConfirm)
    document.getElementById('delete-cancel-btn').addEventListener('click', handleDeleteCancel)
    document.getElementById('delete-dialog').addEventListener('close', effacePlantId)
}

init()

// ----------------------------------- fetch api --------------------
// ----------------------------------------------------loadPlants()
async function loadPlants () {
     inventoryLoader.hidden = false

     try {
        const sorted = getStoredPlants()
        if(Array.isArray(sorted)){
            SourceData.plants = sorted
        } else {
            SourceData.plants = await fetchPlants()
        }
        
        fillCategoryOptions(SourceData.plants)
        refreshUI()
        
        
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
    
    const idP = document.getElementById('plant-id').value
    const formObject = readFormValues()
    const erreurs = validerForm(formObject , SourceData.plants , idP)
    showFormErrors(erreurs)
    if (!isFormValid(erreurs)) return ;

    if( !idP){
        const plant = buildPlant(formObject)
        addPlant(plant)
        
    }
    else{
        updatePlant(idP , formObject)
    }
    refreshUI()
    resetFormMode()
    
    window.location.hash = '#inventaire'
    

}

// ============================= DRY===============
function refreshUI(){
    renderVisiblePlants()               
    renderKpis(calculateKpis(SourceData.plants))   
    savePlants(SourceData.plants)
}                                                  
// =================================================

// -----------------------------------modifier and supprimer plant ---------------


// ---------------------------------------------handleGridClick(event)
function handleGridClick(event) {
    const btn = event.target.closest('button[data-action]')
    if(!btn) return ;
    const btnAction = btn.dataset.action
    const btnId = btn.dataset.id

    const plantX = SourceData.plants.find(p => p.id === btnId)
    if(!plantX) return 
    
    
    if(btnAction === "delete"){

        plantToDeleteId = btnId
        openDeleteDialog(plantX.name)
        
        
    }

    // -------------edit
    if(btnAction === 'edit') {
        fillForm(plantX)
        setFormMode(true)
        window.location.hash = "#ajout"

        setTimeout(() => {
            document.getElementById("name")?.focus();
        }, 50); 
    }
    
    
}
// =============================== POP UP ================
// -------------------handleDeleteConfirm()
function handleDeleteConfirm(){
    if(plantToDeleteId !== null){
        removePlant(plantToDeleteId)
        closeDeleteDialog()
        refreshUI()
    }
}

// ----------------handleDeleteCancel()
function handleDeleteCancel(){
    plantToDeleteId = null
    closeDeleteDialog()
}

// -------------effacePlantId()
function effacePlantId(){
    plantToDeleteId = null
}
// ===========================================================

// ---------------------handleCancel()
function handleCancel() {
    resetFormMode()
    window.location.hash = '#inventaire'
    
}

// ----------------------------- Weather -------------------------------
// -----------------------------------------handleWeatherSearch()
async function handleWeatherSearch(){

    document.getElementById('weather-result').hidden = true;

    const city = document.getElementById('city').value.trim()
    if(!city){
        showWeatherError('Entrer une ville avant de rechercher .')
        return
    }  ;
    clearWeatherError()
    setWeatherLoading(true)

    try {
        const coordinates = await fetchCoordinates(city)
        

        const weather = await fetchWeather(coordinates.latitude , coordinates.longitude)
        

        const advice = getWeatherAdvice(
            weather.current.temperature_2m,
            weather.current.precipitation,
            weather.current.wind_speed_10m
        )

        renderWeather(coordinates.name , weather, advice)
    }catch (error) {
        console.error(error)

        if (error.message === "Ville introuvable"){
            showWeatherError("Ville introuvable")
        }else {
            showWeatherError('Impossible de récupérer la météo , vérifiier votre connexion.')
        }
    }finally {
        setWeatherLoading(false)
    }

}

// ---------------------------------- villes rapides 
document.getElementById('weather-cities').addEventListener('click' , (e) => {
    const btn = e.target.closest('[data-city]')
    if(!btn) return ;
    document.getElementById('city').value = btn.dataset.city
    handleWeatherSearch()
})

// ------------------------------------ search / Filter --------------
// ----------------------------renderVisiblePlants()
export function renderVisiblePlants() {
    renderPlants(getVisibilitePlants(SourceData.plants, changers))
}

// -----------------------------handleFiltersChange()
export function handleFiltersChange() {
    changers.search = document.getElementById('search').value
    changers.category = document.getElementById('category').value
    changers.sort =  document.getElementById('sort').value
    renderVisiblePlants()
}
