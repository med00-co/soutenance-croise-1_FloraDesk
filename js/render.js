// ======================= CONSTANTES =============================
const CARD_CLASSES = "group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-[#f8faf8] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest-900/10 motion-reduce:animate-none motion-reduce:transition-none";

import { PLACEHOLDER_IMAGE, escapeHtml, formatPrice, isCriticalStock } from "./utils.js";


// ================================ ICONS ============================
const ICONS = {
  water: `<svg class="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>`,
  sun: `<svg class="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>`,
  leaf: `<svg class="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path></svg>`,
  edit: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>`,
  trash: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>`
};

// ================================ FUNCTIONS ============================

// ---------------------------------------calculateCareLevel(plant)
function calculateCareLevel(plant) {
  if (plant.category === 'Succulente' || plant.watering === 'Faible') {
    return { label: 'FACILE', color: 'bg-emerald-500' };
  }
  if (plant.category === 'Arbre fruitier' || plant.watering === 'Fréquent') {
    return { label: 'EXPERT', color: 'bg-rose-500' };
  }
  return { label: 'MOYEN', color: 'bg-amber-500' };
}

// ------------------------------------------------------createCriticalBadge()
function createCriticalBadge() {
  return `<span class="absolute left-3 top-3 z-20 animate-pulse rounded-full bg-alert-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">Stock critique</span>`;
}

// -----------------------------------------------------createPlantImage(plant)
function createPlantImage(plant) {
  const src = escapeHtml(plant.image || PLACEHOLDER_IMAGE);
  const alt = escapeHtml(plant.name);
  return `
    <div class="relative flex h-50 w-full items-center justify-center bg-[#e6efe6] p-4">
      <img src="${src}" alt="${alt}" loading="lazy"
        class="h-full w-full object-contain drop-shadow-md transition duration-500 group-hover:scale-105 motion-reduce:transition-none">
    </div>`;
}

// --------------------------------------------------createCareStats(plant)

function createCareStats(plant) {
  return `
    <div class="grid grid-cols-3 gap-1 border-b border-gray-200 bg-white/50 px-2 py-4 text-center">
      
      <!-- Water -->
      <div class="flex flex-col items-center justify-start h-full px-1">
        ${ICONS.water}
        <span class="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-500">Eau</span>
        <span class="text-xs font-semibold text-gray-800 leading-tight">${escapeHtml(plant.watering)}</span>
      </div>

      <!-- Light -->
      <div class="flex flex-col items-center justify-start h-full border-x border-gray-200 px-1">
        ${ICONS.sun}
        <span class="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-500">Lumière</span>
        <span class="text-xs font-semibold text-gray-800 leading-tight">${escapeHtml(plant.exposition)}</span>
      </div>

      <!-- Type / Category -->
      <div class="flex flex-col items-center justify-start h-full px-1">
        ${ICONS.leaf}
        <span class="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-500">Type</span>
        <span class="text-xs font-semibold text-gray-800 leading-tight line-clamp-2">${escapeHtml(plant.category)}</span>
      </div>

    </div>`;
}

// ---------------------------------------------------createStockAndPrice(plant)
function createStockAndPrice(plant) {
  const quantityColor = isCriticalStock(plant) ? "text-alert-600" : "text-gray-800";
  const stockPercentage = Math.min((plant.quantity / 100) * 100, 100); 
  const barColor = isCriticalStock(plant) ? "bg-alert-500" : "bg-emerald-400";

  return `
    <div class="px-5 py-4 bg-transparent flex-1 flex flex-col justify-end">
      <div class="flex items-end justify-between mb-3">
        <div>
          <p class="text-[11px] text-gray-500 font-medium mb-0.5">Prix</p>
          <p class="font-mono text-xl font-bold text-gray-900">${formatPrice(plant.price)}</p>
        </div>
        <div class="text-right">
          <p class="text-[11px] text-gray-500 font-medium mb-0.5">En stock</p>
          <p class="font-mono text-sm font-semibold ${quantityColor}">${plant.quantity} unités</p>
        </div>
      </div>
      <!-- Stock Progress Bar -->
      <div class="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
        <div class="h-full rounded-full ${barColor} transition-all duration-1000" style="width: ${stockPercentage}%"></div>
      </div>
    </div>`;
}

// ----------------------------------------------------createActions(plant)
function createActions(plant) {
  const name = escapeHtml(plant.name);
  return `
    <div class="absolute right-3 top-3 z-20 flex gap-1 opacity-100 md:opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100">
      <button type="button" data-action="edit" data-id="${plant.id}" aria-label="Modifier ${name}"
        class="rounded-full bg-white/90 p-2 text-gray-600 shadow-sm backdrop-blur-sm transition hover:bg-emerald-100 hover:text-emerald-700">
        ${ICONS.edit}
      </button>
      <button type="button" data-action="delete" data-id="${plant.id}" aria-label="Supprimer ${name}"
        class="rounded-full bg-white/90 p-2 text-gray-600 shadow-sm backdrop-blur-sm transition hover:bg-rose-100 hover:text-rose-700">
        ${ICONS.trash}
      </button>
    </div>`;
}

// -------------------------------------------------createCardBody(plant)
function createCardBody(plant) {
  const careLevel = calculateCareLevel(plant);
  
  return `
    <div class="flex flex-1 flex-col">
      <div class="px-5 pt-4 pb-3 text-center bg-transparent">
        <h3 class="font-display text-lg font-bold text-gray-900 leading-tight">${escapeHtml(plant.name)}</h3>
        <p class="text-xs italic text-gray-500 mt-0.5">${escapeHtml(plant.scientificName)}</p>
      </div>
      
      ${createCareStats(plant)}
      ${createStockAndPrice(plant)}
      
      <!-- Colored Care Level Banner -->
      <div class="mt-auto w-full ${careLevel.color} py-2 text-center">
        <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
          ${careLevel.label}
        </span>
      </div>
    </div>`;
}

// --------------------------------------------handleImageError(event)
function handleImageError(event) {
  event.target.src = PLACEHOLDER_IMAGE;
}

// ---------------------------------------------createPlantCard(plant, index = 0)
export function createPlantCard(plant, index = 0) {
  const card = document.createElement("article");
  card.className = CARD_CLASSES;
  card.dataset.id = plant.id;
  card.style.animationDelay = `${Math.min(index, 12) * 50}ms`;

  card.innerHTML = `
    ${isCriticalStock(plant) ? createCriticalBadge() : ""}
    ${createActions(plant)}
    ${createPlantImage(plant)}
    ${createCardBody(plant)}`;

  card.querySelector("img").addEventListener("error", handleImageError, { once: true });
  return card;
}

// --------------------------------------------------------CreateCardsPlants(array)
export function renderPlants(array) {
    const gridPlants = document.getElementById('plants-grid')
    const emptyState = document.getElementById('empty-state')
    gridPlants.innerHTML = ""
    if(array.length == 0){
        emptyState.hidden = false
    }else {
        emptyState.hidden = true
        array.forEach((plant) => {
            gridPlants.appendChild(createPlantCard(plant))
        })
    }
    
}

// -------------------------------------------KPIs ---------------------------------
export function renderKpis(kpis){
    const kpiRef = document.getElementById('kpi-refs')
    const kpiQuantity = document.getElementById('kpi-qty')
    const kpiValue = document.getElementById('kpi-value')
    

    kpiRef.textContent = kpis.ref
    kpiQuantity.textContent = `${kpis.qty} ${kpis.qty > 1 ? "unités" : "unité"}`
    kpiValue.textContent = `${kpis.value} DH`
}
 
// ------------------------------add Plants ---------------------------
// --------------------------------------readFormValues()
// ----------------------------------------------------
export function readFormValues() {
    return {
        nom: document.getElementById('name').value.trim(),
        scientificName: document.getElementById('scientificName').value.trim(),
        categorie: document.getElementById('category-field').value.trim(),
        exposition: document.getElementById('exposition').value.trim(),
        watering: document.getElementById('watering').value.trim(),
        quantite: document.getElementById('quantity').value.trim(),
        prix: document.getElementById('price').value.trim(),
        image: document.getElementById('image').value.trim()
    };
}

// -----------------------------------------------showFormErrors(erreurs)
export function showFormErrors(erreurs) {
    const fields = {
        nom:             { input: 'name',            error: 'name-error' },
        scientificName:  { input: 'scientificName',  error: 'scientificName-error' },
        categorie:       { input: 'category-field',  error: 'category-error' },
        exposition:      { input: 'exposition',      error: 'exposition-error' },
        watering:        { input: 'watering',        error: 'watering-error' },
        quantite:        { input: 'quantity',        error: 'quantity-error' },
        prix:            { input: 'price',           error: 'price-error' },
        image:           { input: 'image',           error: 'image-error' }
    };

    for (const key in fields) {
        const inputEl = document.getElementById(fields[key].input);
        const errorEl = document.getElementById(fields[key].error);
        const message = erreurs[key] || "";

        if (errorEl) errorEl.textContent = message;

        if (inputEl) {
            if (message) {
                inputEl.setAttribute('aria-invalid', 'true');
            } else {
                inputEl.removeAttribute('aria-invalid');
            }
        }
    }
}

// ------------------------------------Modifie and delete -------------------
// -----------------------------------fillForm(plant)
export function fillForm(plant) {
    document.getElementById('plant-id').value = plant.id || "";

    document.getElementById('name').value = plant.name || "";
    document.getElementById('scientificName').value = plant.scientificName || "";
    document.getElementById('category-field').value = plant.category || "";
    document.getElementById('exposition').value = plant.exposition || "";
    document.getElementById('watering').value = plant.watering || "";
    document.getElementById('quantity').value = plant.quantity ?? "";
    document.getElementById('price').value = plant.price ?? "";
    document.getElementById('image').value = plant.image || "";
}

// ---------------------------------setFormMode(isEdit)
export function setFormMode(isEdit) {
    document.getElementById('form-title').textContent = isEdit ?  "Modifier la plante" : "Ajouter une plante"
    document.getElementById('save-btn').textContent = isEdit ? "Mettre à jour" : "Enregistrer"
}

// --------------------------------- resetFormMode()
export function resetFormMode() {
    document.getElementById('plant-form').reset()
    document.getElementById('plant-id').value = ""
    setFormMode(false)
    showFormErrors({})
}

// -------------------------------- Weather -------------------------
// -------------------------------------------setWeatherLoading(isLoading)
export function setWeatherLoading(isLoading) {
    const weatherLoad = document.getElementById('weather-loader')
    const weatherBtn = document.getElementById('weather-btn')

    if(isLoading){
       weatherLoad.hidden = false
       weatherBtn.disabled = true
    }else{
        weatherLoad.hidden = true
        weatherBtn.disabled = false
    }
}
// ----------------------------------------showWeatherError(message)
export function showWeatherError(message) {
    const weatherError = document.getElementById('weather-error')
    weatherError.textContent = message
    weatherError.hidden = false
}

// ---------------------------------------clearWeatherError()
export function clearWeatherError() {
    const weatherError = document.getElementById('weather-error')
    weatherError.textContent = ""
    weatherError.hidden = true
}

// -----------------------------renderWeather(cityName, weather, advice)
// -----------------------------renderWeather(cityName, weather, advice)
export function renderWeather(cityName, weather, advice) {
    const { current, current_units } = weather;

    const temperature   = Math.round(current.temperature_2m);
    const tempUnit      = current_units.temperature_2m;
    const windSpeed     = current.wind_speed_10m ?? 0;
    const windUnit      = current_units.wind_speed_10m ?? "km/h";
    const precipitation = current.precipitation ?? 0;
    const precipUnit    = current_units.precipitation ?? "mm";
    const humidity      = current.relative_humidity_2m ?? 0;
    const humidityUnit  = current_units.relative_humidity_2m ?? "%";
    const weatherCode   = current.weather_code ?? 0;

    // 1) Ville + état du ciel
    document.getElementById('weather-city').textContent = cityName;
    document.getElementById('weather-condition').textContent = labelFromCode(weatherCode);

    // 2) Température
    document.getElementById('temp').textContent = `${temperature}${tempUnit}`;

    // 3) Les 3 indicateurs (séparés maintenant)
    document.getElementById('wind-rain').textContent     = `${windSpeed} ${windUnit} -- ${precipitation} ${precipUnit} -- ${humidity}${humidityUnit}`;
    

    // 4) Conseil d'entretien
    document.getElementById('advice').textContent = advice;

    // 5) Afficher la carte + changer l'icône / le fond
    document.getElementById('weather-result').hidden = false;
    document.getElementById('weather').dataset.condition = conditionFromCode(weatherCode);
}

// ---------- helpers (codes WMO) ----------
function labelFromCode(code) {
    if (code === 0) return "Ciel dégagé";
    if (code <= 3)  return "Nuageux";
    if (code <= 48) return "Brouillard";
    if (code <= 67) return "Pluie";
    if (code <= 77) return "Neige";
    if (code <= 82) return "Averses";
    if (code <= 86) return "Averses de neige";
    return "Orage";
}

function conditionFromCode(code) {
    if (code === 0) return "sunny";
    if (code <= 3)  return "cloudy";
    if (code <= 48) return "fog";
    if (code <= 67) return "rain";
    if (code <= 77) return "snow";
    if (code <= 82) return "rain";
    if (code <= 86) return "snow";
    return "storm";
}