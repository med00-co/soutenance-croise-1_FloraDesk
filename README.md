# FloraDesk – Gestion de pépinière et météo agricole
 
Application web de gestion d'inventaire pour une pépinière, avec météo en temps réel par ville.
Projet individuel YouCode, réalisé en **JavaScript Vanilla** (sans framework) et **Tailwind CSS v4**.
 
> Auteur : Mohamed Id irrami – YouCode Safi – 2026
-----------------------------------------
> live Demo : https://med00-co.github.io/soutenance-croise-1_FloraDesk/


## Contexte
 
La pépinière FloraDesk suivait ses stocks sur papier : erreurs de comptage, ruptures imprévues et difficulté à décider de l'arrosage selon la météo locale. FloraDesk digitalise ce suivi : inventaire consultable et modifiable, alerte visuelle sur les stocks critiques, indicateurs clés et météo de la ville avec un conseil d'entretien.
 
## Aperçu
 
| Accueil : indicateurs et météo | Inventaire : recherche, filtre, tri | Ajout / modification d'une plante |
|---|---|---|
| ![Accueil](./assets/screenshot-accueil.png) | ![Inventaire](./assets/screenshot-inventaire.png) | ![Formulaire](./assets/screenshot-ajout.png) |
 
## Fonctionnalités
 
### Tableau de bord
- **3 indicateurs** calculés dynamiquement avec `reduce` : références, quantité totale d'unités, valeur financière du stock (en DH).
- **Widget météo** (API Open-Meteo, sans clé) : saisie ou choix rapide d'une ville, température, vent, pluie, humidité et **conseil d'entretien** adapté.
- L'icône et la couleur du widget changent selon la météo : soleil, nuageux, pluie, orage, neige, brouillard (animations CSS, désactivées si l'utilisateur préfère moins de mouvement).
- États gérés : **chargement** (loader), **erreur** claire (ville introuvable, réseau coupé), état initial.

### Inventaire
- Grille responsive de cartes générées dynamiquement, sans rechargement de page.
- Badge rouge **« Stock critique »** quand la quantité est **inférieure ou égale à 5** (0 inclus).
- **Recherche** par nom commun ou nom scientifique, insensible à la casse et aux accents.
- **Filtre** par catégorie, **tri** par nom (A-Z / Z-A), prix et quantité. Les trois se combinent.
- **État vide** quand aucun résultat ne correspond.

### Gestion des plantes (CRUD)
- **Ajout** par formulaire validé avec des expressions régulières.
- **Modification** : le même formulaire est prérempli, la liste et les indicateurs sont mis à jour immédiatement.
- **Suppression** après confirmation.
- **Sauvegarde automatique dans le `localStorage`** : les modifications sont conservées après rechargement de la page.


### Règles de validation
 
| Champ | Règle |
|---|---|
| Nom | 2 à 50 caractères : lettres (accents inclus), espaces, tirets, apostrophes |
| Nom scientifique | Optionnel, 80 caractères maximum |
| Catégorie, exposition, arrosage | Choix obligatoire |
| Quantité | Nombre entier (0 accepté) |
| Prix | Nombre supérieur à 0, 2 décimales maximum, séparateur point |
| Image | Optionnelle ; si renseignée : URL `http(s)` terminant par `.jpg`, `.jpeg` ou `.png` |
 
## Technologies
 
- HTML5 sémantique, JavaScript ES modules (aucune bibliothèque)
- Tailwind CSS v4 (CLI)
- `fetch` avec `async / await` et `try / catch / finally`
- API [Open-Meteo](https://open-meteo.com/) : géocodage puis prévisions
- json-server (source de données locale)
- Git / GitHub : commits conventionnels, GitHub Projects


## Installation et lancement
 
Prérequis : [Node.js](https://nodejs.org/) et l'extension VS Code **Live Server**.
 
```bash
# 1. Cloner le dépôt
git clone <URL_DU_DEPOT>
cd <NOM_DU_DOSSIER>
 
# 2. Installer les dépendances
npm install
 
# 3. Terminal 1 : compiler Tailwind en continu
npm run dev
 
# 4. Terminal 2 : lancer la source de données (port 3000)
npx json-server --watch ./data/plants.json --port 3000
```
 
5. Ouvrir `index.html` avec **Live Server** (clic droit, « Open with Live Server »).
> L'application doit être servie en `http://` (Live Server) : `fetch` et les modules ES ne fonctionnent pas en ouvrant le fichier directement.
 
### Réinitialiser les données
Les modifications sont stockées dans le navigateur. Pour revenir aux 120 plantes d'origine : DevTools, onglet **Application**, **Local Storage**, supprimer la clé `floradesk:plants`, puis recharger.
 
## Structure du projet
 
```
floradesk/
├── index.html            3 pages (sections) : Accueil, Inventaire, Ajout
├── src/input.css         Tailwind : thème, animations, utilitaires SVG
├── dist/output.css       CSS généré (npm run dev)
├── data/plants.json      { "plants": [ 120 plantes ] }
├── assets/               logos et captures d'écran
└── js/
    ├── main.js           événements, navigation, orchestration
    ├── state.js          données (SourceData) et filtres courants
    ├── api.js            tous les appels réseau (aucun DOM)
    ├── kpis.js           calcul des indicateurs (fonction pure)
    ├── crud.js           ajout, modification, suppression
    ├── validation.js     expressions régulières et messages d'erreur
    ├── filters.js        recherche, filtre, tri
    ├── storage.js        sauvegarde et lecture du localStorage
    ├── weather.js        conseil d'entretien selon la météo
    ├── utils.js          constantes et petites fonctions
    └── render.js         tout ce qui modifie le DOM
```
 
## Choix techniques
 
- **Séparation des responsabilités** : réseau (`api.js`), logique (`kpis.js`, `filters.js`, `crud.js`, `validation.js`) et rendu (`render.js`) sont dans des modules distincts.
- **Source unique de vérité** : `SourceData.plants`. Après chaque changement, `refreshUI()` redessine la liste, recalcule les indicateurs et sauvegarde.
- **Délégation d'événements** : un seul écouteur sur la grille, boutons identifiés par `data-action` et `data-id`.
- **Sécurité** : `escapeHtml` empêche l'injection de HTML dans les cartes.
- **Filtres sans effet de bord** : `filter`, `filter`, puis `sort` sur une copie ; l'état d'origine n'est jamais modifié.
- **Stockage d'abord** : au démarrage, les données du `localStorage` sont utilisées si elles existent et sont valides (`Array.isArray`) ; sinon elles sont chargées depuis le JSON, puis sauvegardées.
- **Météo en deux étapes** : le géocodage donne latitude et longitude, puis la prévision donne les valeurs actuelles. Le design est piloté par un seul attribut `data-condition`.


## Accessibilité
 
- Structure sémantique (`header`, `nav`, `main`, `section`, `footer`) et titres hiérarchisés.
- Labels associés à tous les champs, `aria-live` sur les messages, `aria-invalid` sur les champs en erreur, `aria-current` sur la page active.
- Focus clavier visible et animations désactivables (`prefers-reduced-motion`).


## Limites et pistes d'amélioration
 
- Le premier chargement dépend de json-server (le fichier JSON seul permettrait un déploiement statique).
- Les modifications sont locales au navigateur (pas de serveur de sauvegarde).
- Pistes : déploiement en ligne, export CSV, suivi des arrosages par date, module de vente rapide.


## Organisation du travail
 
- Workflow Git : branches `main` et `develop`, commits atomiques et conventionnels (`feat`, `fix`, `refactor`, `style`, `docs`).
- Suivi Agile : tableau GitHub Projects (Backlog, To Do, In Progress, Testing, Done).

## Auteur : 
```
                                  Mohamed Id irrami 
                   - YouCode - Projet réalisé au sein d'une formation - 
```
