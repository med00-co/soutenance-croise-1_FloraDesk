// ======================= CONSTANTES =============================
const CARD_CLASSES = "group relative flex min-h-[27rem] animate-fade-up flex-col rounded-2xl border-2 bg-leaves p-3 shadow-lg shadow-black/15 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/25 motion-reduce:animate-none motion-reduce:transition-none";

const CRITICAL_CARD_CLASSES = "ring-4 ring-alert-600/50";

const LEAF_BADGE = `<svg viewBox="0 0 48 48" class="absolute inset-0 size-full fill-current" aria-hidden="true"><path d="M24 3C12 6 5 16 6 28c1 10 9 17 18 17s17-7 18-17C43 16 36 6 24 3z"/><path d="M24 9v33M24 22l-8-6M24 30l-9-6M24 22l8-6M24 30l9-6" fill="none" stroke="white" stroke-opacity=".35" stroke-width="1.5" stroke-linecap="round"/></svg>`;

const FRAME_THEMES = {
  "Aromatique":         { paper: "bg-emerald-50", border: "border-emerald-300", ribbon: "bg-emerald-600", splash: "bg-emerald-300/60", splash2: "bg-lime-200/70" },
  "Plante d'intérieur": { paper: "bg-teal-50",    border: "border-teal-300",    ribbon: "bg-teal-600",    splash: "bg-teal-300/60",    splash2: "bg-cyan-200/70" },
  "Arbre fruitier":     { paper: "bg-amber-50",   border: "border-amber-300",   ribbon: "bg-orange-500",  splash: "bg-orange-300/60",  splash2: "bg-yellow-200/70" },
  "Succulente":         { paper: "bg-lime-50",    border: "border-lime-300",    ribbon: "bg-lime-600",    splash: "bg-lime-300/60",    splash2: "bg-green-200/70" },
  "Plante ornementale": { paper: "bg-pink-50",    border: "border-pink-300",    ribbon: "bg-fuchsia-600", splash: "bg-pink-300/60",    splash2: "bg-purple-200/70" }
};
const DEFAULT_FRAME = { paper: "bg-stone-50", border: "border-stone-300", ribbon: "bg-stone-500", splash: "bg-stone-300/60", splash2: "bg-stone-200/70" };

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
    return { label: 'FACILE', color: 'bg-emerald-600', stars: 2 };
  }
  if (plant.category === 'Arbre fruitier' || plant.watering === 'Fréquent') {
    return { label: 'EXPERT', color: 'bg-rose-600', stars: 6 };
  }
  return { label: 'MOYEN', color: 'bg-amber-600', stars: 4 };
}

// ---------------------------------------getFrameTheme(plant)
function getFrameTheme(plant) {
  return FRAME_THEMES[plant.category] || DEFAULT_FRAME;
}

// ------------------------------------------------------createCriticalBadge()
function createCriticalBadge() {
  return `<span class="absolute bottom-0 left-1/2 z-20 -translate-x-1/2 animate-pulse whitespace-nowrap rounded-full bg-alert-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">Stock critique</span>`;
}

// -----------------------------------------------------createCardHeader(plant, theme)
function createCardHeader(plant, theme) {
  const leafColor = isCriticalStock(plant) ? "text-alert-600" : "text-leaf-600";
  return `
    <div class="flex items-start gap-2">
      <div class="${theme.ribbon} grid h-12 w-9 shrink-0 place-items-start justify-items-center pt-2 shadow-md [clip-path:polygon(0_0,100%_0,100%_100%,50%_82%,0_100%)] [&>svg]:size-5 [&>svg]:text-white">${ICONS.leaf}</div>

      <div class="min-w-0 flex-1 pt-0.5 text-center">
        <div class="flex justify-center gap-1.5 [&>svg]:size-3.5">${ICONS.sun}${ICONS.water}</div>
        <h3 class="mt-0.5 line-clamp-2 font-display text-base font-bold uppercase leading-tight text-forest-900">${escapeHtml(plant.name)}</h3>
        <p class="truncate text-[11px] italic text-ink-500 empty:hidden">${escapeHtml(plant.scientificName)}</p>
      </div>

      <div class="flex shrink-0 flex-col items-center gap-1">
        <div class="relative grid size-12 place-items-center drop-shadow-md ${leafColor}" title="En stock : ${plant.quantity}" aria-label="En stock : ${plant.quantity}">
          ${LEAF_BADGE}
          <span class="relative font-display text-lg font-bold leading-none text-white">${plant.quantity}</span>
        </div>
        <div class="grid size-10 place-items-center rounded-full bg-linear-to-br from-yellow-200 via-sun-400 to-amber-600 font-mono text-xs font-bold text-forest-950 shadow-md ring-2 ring-white" title="${formatPrice(plant.price)}" aria-label="Prix : ${formatPrice(plant.price)}">${Math.round(plant.price)}</div>
      </div>
    </div>`;
}

// -----------------------------------------------------createPlantImage(plant, theme)
function createPlantImage(plant, theme) {
  const src = escapeHtml(plant.image || PLACEHOLDER_IMAGE);
  const alt = escapeHtml(plant.name);
  return `
    <div class="relative mt-2 grid flex-1 place-items-center py-3">
      <div aria-hidden="true" class="${theme.splash} absolute inset-x-1 inset-y-1 rounded-[45%_55%_50%_50%/55%_45%_55%_45%] blur-xl"></div>
      <div aria-hidden="true" class="${theme.splash2} absolute bottom-0 right-0 size-2/5 rounded-full blur-xl"></div>
      <img src="${src}" alt="${alt}" loading="lazy"
        class="relative aspect-square w-[78%] rounded-[42%_58%_55%_45%/48%_44%_56%_52%] object-cover shadow-lg ring-4 ring-white/80 transition duration-700 group-hover:rotate-2 group-hover:scale-105 motion-reduce:transition-none">
      ${isCriticalStock(plant) ? createCriticalBadge() : ""}
      ${createActions(plant)}
    </div>`;
}

// --------------------------------------------------createCareStats(plant, careLevel)
function createCareStats(plant, careLevel) {
  return `
    <div class="rounded-lg bg-white/60 px-3 py-2 text-center ring-1 ring-black/5">
      <p class="text-[11px] italic leading-snug text-ink-700">
        ${escapeHtml(plant.category)} · Arrosage <strong>${escapeHtml(plant.watering)}</strong> · <strong>${escapeHtml(plant.exposition)}</strong>
      </p>
      <div class="mt-1.5 flex items-center justify-center gap-2">
        <span class="rounded-full ${careLevel.color} px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.15em] text-white">${careLevel.label}</span>
        <span role="img" aria-label="Niveau ${careLevel.label}" class="text-xs leading-none text-sun-600">${"★".repeat(careLevel.stars)}</span>
      </div>
    </div>`;
}

// ---------------------------------------------------createStockAndPrice(plant)
function createStockAndPrice(plant) {
  const quantityColor = isCriticalStock(plant) ? "text-alert-600" : "text-forest-900";
  const stockPercentage = Math.min((plant.quantity / 100) * 100, 100); 
  const barColor = isCriticalStock(plant) ? "bg-alert-600" : "bg-leaf-500";

  return `
    <div class="mt-2 px-1">
      <div class="flex items-center justify-between font-mono text-[12px] font-bold">
        <span class="${quantityColor}">${plant.quantity} ${plant.quantity > 1 ? "unités" : "unité"}</span>
        <span class="text-sun-600">${formatPrice(plant.price)}</span>
      </div>
      <div class="mt-1 h-1 w-full overflow-hidden rounded-full bg-black/10">
        <div class="h-full rounded-full ${barColor} transition-all duration-1000" style="width: ${stockPercentage}%"></div>
      </div>
    </div>`;
}

// ----------------------------------------------------createActions(plant)
function createActions(plant) {
  const name = escapeHtml(plant.name);
  return `
    <div class="absolute right-0 top-0 z-20 flex gap-1 opacity-100 md:opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100">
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
  const theme = getFrameTheme(plant);
  
  return `
    <div class="flex flex-1 flex-col">
      ${createCardHeader(plant, theme)}
      ${createPlantImage(plant, theme)}
      ${createCareStats(plant, careLevel)}
      ${createStockAndPrice(plant)}
    </div>`;
}

// --------------------------------------------handleImageError(event)
function handleImageError(event) {
  event.target.src = PLACEHOLDER_IMAGE;
}

// ---------------------------------------------createPlantCard(plant, index = 0)
export function createPlantCard(plant, index = 0) {
  const theme = getFrameTheme(plant);
  const card = document.createElement("article");
  card.className = `${CARD_CLASSES} ${theme.paper} ${theme.border} ${isCriticalStock(plant) ? CRITICAL_CARD_CLASSES : ""}`;
  card.dataset.id = plant.id;
  card.style.animationDelay = `${Math.min(index, 12) * 50}ms`;

  card.innerHTML = createCardBody(plant);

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

    document.getElementById('form-mode-label').textContent = isEdit ? "Modification" : "Nouvelle fiche"
    
    const badge = document.getElementById('form-mode-label').parentElement
    badge.className = isEdit
        ? "inline-flex items-center gap-2 rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-yellow-700 ring-1 ring-inset ring-yellow-500/20"
        : "inline-flex items-center gap-2 rounded-full bg-leaf-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-leaf-600 ring-1 ring-inset ring-leaf-500/20"
    
    document.getElementById('form-subtitle').hidden = isEdit

    document.getElementById('point').className = isEdit ? "size-1.5 rounded-full bg-yellow-500" : "size-1.5 rounded-full bg-leaf-500"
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

    // Ville + état du ciel
    document.getElementById('weather-city').textContent = cityName;
    document.getElementById('weather-condition').textContent = labelFromCode(weatherCode);

    // Température
    document.getElementById('temp').textContent = `${temperature}${tempUnit}`;

    //  wind / pluie / humidité
    document.getElementById('wind-rain').textContent     = `Vent: ${windSpeed} ${windUnit} -- Pluie: ${precipitation} ${precipUnit} -- Humidité: ${humidity}${humidityUnit}`;
    

    // Conseil 
    document.getElementById('advice').textContent = advice;

    //  Afficher la carte + changer l'icône / le fond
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



// --------------------------------------------------------FILTER & Search ------------------------
export function fillCategoryOptions(plants) {

    const categoriesSelect  = document.getElementById('category')
    if(!categoriesSelect) return ;


    let set = [...new Set(plants.map(p => p.category))]
    set.sort((a, b)=> a.localeCompare(b, "fr"))

    set.forEach(category => {
        const option = document.createElement('option')
        option.value = category
        option.textContent = category

        categoriesSelect.appendChild(option)
    })
    
}

// ---------------------------------------POP UP---------------------------------
// ------------------------------------openDeleteDialog(plantName)
export function openDeleteDialog(plantName) {
    document.getElementById('delete-message').textContent = plantName
    const dialog = document.getElementById('delete-dialog')
    dialog.showModal()
}

// ------------------------------------closeDeleteDialog()
export function closeDeleteDialog() {
    document.getElementById('delete-dialog').close()
}
