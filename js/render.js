// ======================= CONSTANTES =============================
const CARD_CLASSES = "group relative flex animate-fade-up flex-col overflow-hidden rounded-3xl border border-line-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest-900/10 motion-reduce:animate-none motion-reduce:transition-none";

// ========================= Import =======================
import { PLACEHOLDER_IMAGE, escapeHtml, formatPrice, isCriticalStock } from "./utils.js";

// ================================ FUNCTIONS ============================

// ------------------------------------------------------createCriticalBadge()
function createCriticalBadge() {
  return `<span class="absolute right-3 top-3 z-20 animate-pulse rounded-full bg-alert-600 px-3 py-1 text-xs font-bold text-white shadow-md">Stock critique</span>`;
}



// -----------------------------------------------------createPotImage(plant)
function createPotImage(plant) {
  const src = escapeHtml(plant.image || PLACEHOLDER_IMAGE);
  const alt = escapeHtml(plant.name);
  return `
    <div class="relative">
      <div class="h-24 bg-leaf-100 bg-leaves"></div>
      <div class="-mt-14 flex justify-center">
        <img src="${src}" alt="${alt}" loading="lazy"
          class="size-28 rounded-full object-cover shadow-lg ring-4 ring-white transition duration-500 group-hover:scale-110 motion-reduce:transition-none">
      </div>
    </div>`;
}

// --------------------------------------------------createTags(plant)
function createTags(plant) {
  const tagClasses = "rounded-full px-2.5 py-1 text-xs font-medium";
  return `
    <div class="mt-3 flex flex-wrap justify-center gap-2">
      <span class="${tagClasses} bg-leaf-100 text-leaf-600">${escapeHtml(plant.category)}</span>
      <span class="${tagClasses} bg-cream-100 text-ink-700">${escapeHtml(plant.exposition)}</span>
      <span class="${tagClasses} bg-cream-100 text-ink-700">Arrosage : ${escapeHtml(plant.watering || "-")}</span>
    </div>`;
}

// ---------------------------------------------------createStockAndPrice(plant)
function createStockAndPrice(plant) {
  const quantityColor = isCriticalStock(plant) ? "text-alert-600" : "text-leaf-600";
  return `
    <div class="mt-5 grid w-full grid-cols-2 divide-x divide-line-200 rounded-2xl bg-cream-50 py-3 text-center">
      <div>
        <p class="text-xs text-ink-500">En stock</p>
        <p class="font-mono text-2xl tabular-nums ${quantityColor}">${plant.quantity}</p>
      </div>
      <div>
        <p class="text-xs text-ink-500">Prix unitaire</p>
        <p class="font-mono text-xl tabular-nums text-sun-600">${formatPrice(plant.price)}</p>
      </div>
    </div>`;
}

// ----------------------------------------------------createActions(plant)
function createActions(plant) {
  const name = escapeHtml(plant.name);
  return `
    <div class="mt-4 flex w-full gap-2">
      <button type="button" data-action="edit" data-id="${plant.id}" aria-label="Modifier ${name}"
        class="flex-1 rounded-xl border border-line-200 bg-white px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-leaf-100 hover:text-leaf-600 active:translate-y-px">Modifier</button>
      <button type="button" data-action="delete" data-id="${plant.id}" aria-label="Supprimer ${name}"
        class="flex-1 rounded-xl border border-alert-600/30 bg-alert-100 px-3 py-2 text-sm font-medium text-alert-600 transition hover:bg-alert-600 hover:text-white active:translate-y-px">Supprimer</button>
    </div>`;
}

// -------------------------------------------------createCardBody(plant)
function createCardBody(plant) {
  return `
    <div class="my-auto flex w-full flex-col items-center p-5 text-center">
      <h3 class="font-display text-xl font-bold leading-tight text-forest-900">${escapeHtml(plant.name)}</h3>
      <p class="text-sm italic text-ink-500">${escapeHtml(plant.scientificName)}</p>
      ${createTags(plant)}
      ${createStockAndPrice(plant)}
      ${createActions(plant)}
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
    ${createPotImage(plant)}
    ${createCardBody(plant)}`;

  card.querySelector("img").addEventListener("error", handleImageError, { once: true });
  return card;
}