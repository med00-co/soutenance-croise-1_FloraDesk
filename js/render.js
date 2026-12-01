// ======================= CONSTANTES =============================
const CARD_CLASSES = "group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest-900/10 motion-reduce:animate-none motion-reduce:transition-none";

import { PLACEHOLDER_IMAGE, escapeHtml, formatPrice, isCriticalStock } from "./utils.js";

// ================================ ICONS ============================
const ICONS = {
  water: `<svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>`,
  sun: `<svg class="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>`,
  leaf: `<svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path></svg>`,
  edit: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>`,
  trash: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>`
};

// ================================ FUNCTIONS ============================

// ---------------------------------------calculateCareLevel(plant)
// UX IMPROVEMENT: Calculates a "Care Level" for the bottom banner
function calculateCareLevel(plant) {
  if (plant.category === 'Succulente' || plant.watering === 'Faible') {
    return { label: 'EASY CARE', color: 'bg-emerald-500' };
  }
  if (plant.category === 'Arbre fruitier' || plant.watering === 'Fréquent') {
    return { label: 'EXPERT CARE', color: 'bg-rose-500' };
  }
  return { label: 'MEDIUM CARE', color: 'bg-amber-500' };
}

// ------------------------------------------------------createCriticalBadge()
function createCriticalBadge() {
  return `<span class="absolute right-3 top-3 z-20 animate-pulse rounded-full bg-alert-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">Stock critique</span>`;
}

// -----------------------------------------------------createPlantImage(plant)
function createPlantImage(plant) {
  const src = escapeHtml(plant.image || PLACEHOLDER_IMAGE);
  const alt = escapeHtml(plant.name);
  return `
    <div class="relative pt-8 pb-4 px-6 bg-gradient-to-b from-[#f8fafc] to-white">
      <img src="${src}" alt="${alt}" loading="lazy"
        class="mx-auto h-40 w-full object-contain plant-image-shadow transition duration-500 group-hover:scale-105 motion-reduce:transition-none">
    </div>`;
}

// --------------------------------------------------createCareStats(plant)
// UX IMPROVEMENT: Matches the 3-column icon grid from the image
function createCareStats(plant) {
  return `
    <div class="grid grid-cols-3 gap-2 border-y border-gray-100 bg-white px-4 py-3 text-center">
      <!-- Water -->
      <div class="tooltip-container relative flex flex-col items-center justify-center cursor-help">
        ${ICONS.water}
        <span class="mt-1 text-[10px] font-semibold uppercase tracking-wider text-gray-500">Eau</span>
        <span class="tooltip-text absolute -top-8 z-10 w-max rounded bg-gray-800 px-2 py-1 text-xs text-white shadow-lg">${escapeHtml(plant.watering)}</span>
      </div>
      <!-- Light -->
      <div class="tooltip-container relative flex flex-col items-center justify-center border-x border-gray-100 cursor-help">
        ${ICONS.sun}
        <span class="mt-1 text-[10px] font-semibold uppercase tracking-wider text-gray-500">Lumière</span>
        <span class="tooltip-text absolute -top-8 z-10 w-max rounded bg-gray-800 px-2 py-1 text-xs text-white shadow-lg">${escapeHtml(plant.exposition)}</span>
      </div>
      <!-- Maintenance/Category -->
      <div class="tooltip-container relative flex flex-col items-center justify-center cursor-help">
        ${ICONS.leaf}
        <span class="mt-1 text-[10px] font-semibold uppercase tracking-wider text-gray-500">Type</span>
        <span class="tooltip-text absolute -top-8 z-10 w-max rounded bg-gray-800 px-2 py-1 text-xs text-white shadow-lg">${escapeHtml(plant.category)}</span>
      </div>
    </div>`;
}

// ---------------------------------------------------createStockAndPrice(plant)
// UX IMPROVEMENT: Added a visual stock bar
function createStockAndPrice(plant) {
  const quantityColor = isCriticalStock(plant) ? "text-alert-600" : "text-gray-800";
  const stockPercentage = Math.min((plant.quantity / 100) * 100, 100); // Assuming 100 is max capacity
  const barColor = isCriticalStock(plant) ? "bg-alert-500" : "bg-emerald-400";

  return `
    <div class="px-6 py-4 bg-white">
      <div class="flex items-end justify-between mb-3">
        <div>
          <p class="text-xs text-gray-400 font-medium mb-0.5">Prix unitaire</p>
          <p class="font-mono text-xl font-bold text-gray-900">${formatPrice(plant.price)}</p>
        </div>
        <div class="text-right">
          <p class="text-xs text-gray-400 font-medium mb-0.5">En stock</p>
          <p class="font-mono text-sm font-semibold ${quantityColor}">${plant.quantity} unités</p>
        </div>
      </div>
      <!-- Stock Progress Bar -->
      <div class="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
        <div class="h-full rounded-full ${barColor} transition-all duration-1000" style="width: ${stockPercentage}%"></div>
      </div>
    </div>`;
}

// ----------------------------------------------------createActions(plant)
// UX IMPROVEMENT: Hidden by default, revealed on hover
function createActions(plant) {
  const name = escapeHtml(plant.name);
  return `
    <div class="absolute right-3 top-3 z-20 flex gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
      <button type="button" data-action="edit" data-id="${plant.id}" aria-label="Modifier ${name}"
        class="rounded-full bg-white/90 p-2 text-gray-500 shadow-sm backdrop-blur-sm transition hover:bg-emerald-50 hover:text-emerald-600">
        ${ICONS.edit}
      </button>
      <button type="button" data-action="delete" data-id="${plant.id}" aria-label="Supprimer ${name}"
        class="rounded-full bg-white/90 p-2 text-gray-500 shadow-sm backdrop-blur-sm transition hover:bg-rose-50 hover:text-rose-600">
        ${ICONS.trash}
      </button>
    </div>`;
}

// -------------------------------------------------createCardBody(plant)
function createCardBody(plant) {
  const careLevel = calculateCareLevel(plant);
  
  return `
    <div class="flex flex-1 flex-col">
      <div class="px-6 pt-4 pb-2 text-center">
        <h3 class="font-display text-lg font-bold text-gray-900">${escapeHtml(plant.name)}</h3>
        <p class="text-xs italic text-gray-400">${escapeHtml(plant.scientificName)}</p>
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