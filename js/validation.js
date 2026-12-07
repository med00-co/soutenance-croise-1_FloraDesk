export function validerForm(formObject, plants = [] , currentId = null ) {
    const  nomRegex = /^[\p{L}\s\-']{2,50}$/u
    const scientificRegex = /^[\p{L}\d\s\-\.'×x()]{0,80}$/u;
    const quantityRegex = /^[0-9]+$/
    const priceRegex = /^(?:[1-9]\d*(?:\.\d{1,2})?|0\.(?:[1-9]\d?|0[1-9]))$/
    const imageRegex = /^(https?:\/\/.+\.(jpe?g|png)(\?.*)?)?$/i;

    const erreurs = {}
    // --------------------nom
    if (! nomRegex.test(formObject.nom)){
       erreurs.nom = `Le nom doit contenir entre 2 et 50 caractères et ne peut comporter que
        des lettres, des espaces, des tirets et des apostrophes.`
    }
    else {
        erreurs.nom = ""
    }

    // -------------------nom unique
    const nomActuel = formObject.nom.trim().toLowerCase()
    const AlreadyExist = plants.some(plant =>
        plant.name.trim().toLowerCase() === nomActuel && plant.id !== currentId
    )

    if(AlreadyExist){
        erreurs.nom = "Ce nom existe déja. Entrer un nom différent."
    }

    // ----------------------scientificName
    if (! scientificRegex.test(formObject.scientificName)){
       erreurs.scientificName = `Format invalide (lettres, chiffres, espaces,
        .-×() autorisés, 0 à 80 caractères)`;
    }
    else {
        erreurs.scientificName = ""
    }

    
    // -------------------------------catégorie
    if(formObject.categorie === ""){
        erreurs.categorie = "choisir une catégorie!"
    }else{
        erreurs.categorie = ""
    }

    // ----------------------exposition
    if(formObject.exposition === ""){
        erreurs.exposition = "choisir une exposition!"
    }else{
        erreurs.exposition = ""
    }

    // --------------------------arrossage
    if(formObject.watering === ""){
        erreurs.watering = "choisir un arosage!"
    }else{
        erreurs.watering = ""
    }

    // ----------------------quantité
    if (! quantityRegex.test(formObject.quantite)){
       erreurs.quantite = `Veuillez saisir un nombre entier valide
        (0 ou un nombre positif sans décimale).`
    }else {
        erreurs.quantite = ""
    }

    // -------------------------prix
    if (! priceRegex.test(formObject.prix)){
       erreurs.prix = `Veuillez saisir un nombre positif supérieur à 0,
        avec au maximum 2 chiffres après le point.`
    }else {
        erreurs.prix = ""
    }

    // ----------------------image
    if (! imageRegex.test(formObject.image)){
       erreurs.image = `Veuillez saisir une URL d’image valide commençant par
        http:// ou https:// et se terminant par .jpg, .jpeg ou .png
         (ou laissez le champ vide).`
    }else {
        erreurs.image = ""
    }
    return erreurs
}

