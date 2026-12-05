import { normalizeText } from "../utils.js";

export function filterBySearch(arr, searchInput)
{
    const normlizedSearchInput = normalizeText(searchInput).toLowerCase()
    console.log(normlizedSearchInput);
    
    const filtredTable = arr.filter((element) =>
    {
        if (element.name.toLowerCase().includes(normlizedSearchInput) || element.scientificName.toLowerCase().includes(normlizedSearchInput)) {
            return true
        }
        return false
    }
    )
    return filtredTable
}

export function filterByCategory(arr, category)
{
    const filtredTable = arr.filter((element) => 
        element.category == category
    )
    return filtredTable
}