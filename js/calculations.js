export function totalUnitsInStock(plants_arr)
{
    const totalUnits = plants_arr.reduce((acc, currentPlant) => {
        return acc += (currentPlant.quantity)
    }, 0)
    return totalUnits
}
export function stockTotalValue(plants_arr)
{
    const totalValue = plants_arr.reduce((acc, currentPlant) => {
        return acc += currentPlant.quantity * currentPlant.price
    }, 0)
    return totalValue
}

export function numberOfRefrences(plants_arr)
{
    const plantsWithStock = plants_arr.filter((plant) => plant.quantity > 0)
    return plantsWithStock.length
}

export function stocksCriticalCount(plants_arr)
{
    const filtredPlants = plants_arr.filter((plant) => plant.quantity <= 5)
    return filtredPlants.length
}