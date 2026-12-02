export function validerForm(formObject) {
    const  nomRegex = /^[\p{L}\s\-']{2,50}$/u
    const quantityRegex = /^[0-9]+$/
    const priceRegex = /^(?:[1-9]\d*|0)(?:\.\d{1,2})?$/
    const imageRegex =  /^(https?:\/\/.+\.(jpe?g|png))?$/i

    const erreurs = {}
    // --------------------nom
    if (! nomRegex.test(formObject.nom)){
       erreurs.nom = `Le nom doit contenir entre 2 et 50 caractères et ne peut comporter que
        des lettres, des espaces, des tirets et des apostrophes.`
    }else {
        erreurs.nom = ""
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

