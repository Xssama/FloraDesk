import { normalizeText } from "./utils.js";

export function  plantTitleValidation(title, min_length=3, max_length=80)
{
    const title_normalized = normalizeText(title)
    if (title_normalized == '' || title_normalized.length < min_length || title_normalized.length > max_length) {
        return false
    }
    return true
}

export function  plantScientificNameValidation(scientificName, min_length=3, max_length=80)
{
    const scientificName_normalized = normalizeText(scientificName)
    if (scientificName_normalized == '' || scientificName_normalized.length < min_length || scientificName_normalized.length > max_length) {
        return false
    }
    return true
}

export function priceValidation(price_str, minPrice=0)
{
    const price_float = parseFloat(price_str)
    if (Number.isNaN(price_float) || price_float < minPrice) {
        return false
    }
    return true
}

export function quantityValidation(quantity)
{
    const quantity_Num = Number(quantity)

    if (!Number.isInteger(quantity_Num)) {
        return false
    }
    return true
}

export function categoryValidation(category)
{
    if (category == '') {
        return false
    }
    return true
}

export function expositionValidation(exposition)
{
    if (exposition == '') {
        return false
    }
    return true
}

export function arrosageValidation(arrosage)
{
    if (arrosage == '') {
        return false
    }
    return true
}
