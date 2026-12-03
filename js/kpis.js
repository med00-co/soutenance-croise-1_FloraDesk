// ------------------------------------------------------calculateKpis(plants)
export function calculateKpis(plants) {
    const kpis = {}

    // -----------------------references
    
    // const reference = plants.filter(plant => plant.quantity > 0)
    kpis.ref = plants.length
    

    // ---------------------------------quantity
    const quantity = plants.reduce(sumQuantity,0)
    function sumQuantity (accumulator, element){
        return  accumulator+ element.quantity
    }
    
    kpis.qty = quantity

    // ----------------------------valeurBudgets
    const BudgetT = plants.reduce(getBudget , 0)
    

    function getBudget(accumulator , elem){
        return accumulator + (elem.quantity * elem.price)
    }
    kpis.value = Number(BudgetT.toFixed(2))
    

    return kpis
}