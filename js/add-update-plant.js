import { addPlantToState, editPlantToState, getPlnatsFromState, returnNextPlantID, setPlantsToLS } from "./storage/plants-storage.js"
import { normalizeText } from "./utils.js"
import { plantTitleValidation, plantScientificNameValidation, priceValidation, quantityValidation, categoryValidation, expositionValidation, arrosageValidation } from "./validations.js"

const plant_title = document.getElementById('plant-title')
const plant_title_error = document.getElementById('plant-title-error')
const plant_scientificName = document.getElementById('plant-scientificName')
const scientificName_error = document.getElementById('scientificName-error')
const unit_price = document.getElementById('unit-price')
const unit_price_error = document.getElementById('unit-price-error')
const stock_quantity = document.getElementById('stock-quantity')
const quantity_error = document.getElementById('quantity-error')
const plant_category = document.getElementById('plant-category')
const plant_exposition = document.getElementById('plant-exposition')
const plant_watering = document.getElementById('plant-watering')
const plant_image = document.getElementById('plant-image')

function showFieldError(errorElement, isValid, message) {
    errorElement.textContent = isValid ? "" : message;

    errorElement.classList.toggle("hidden", isValid);

    return isValid;
}

function validateTitle() {
    const isValid = plantTitleValidation(plant_title.value);

    return showFieldError(
        plant_title_error,
        isValid,
        "Le nom de la plante doit contenir entre 3 et 80 caractères."
    );
}

function validateScientificName() {
    const isValid = plantScientificNameValidation(
        plant_scientificName.value
    );

    return showFieldError(
        scientificName_error,
        isValid,
        "Le nom scientifique doit contenir entre 3 et 80 caractères."
    );
}

function validatePrice() {
    const isValid = priceValidation(unit_price.value);

    return showFieldError(
        unit_price_error,
        isValid,
        "Veuillez saisir un prix valide supérieur ou égal à 0."
    );
}

function validateQuantity() {
    const isValid = quantityValidation(stock_quantity.value);

    return showFieldError(
        quantity_error,
        isValid,
        "Veuillez saisir une quantité entière valide supérieure ou gale à 0."
    );
}

export function validatePlantForm()
{
    const Title = validateTitle()
    const scientificName = validateScientificName()
    const price = validatePrice()
    const quantity = validateQuantity()
    const category = categoryValidation(plant_category.value)
    const exposition = categoryValidation(plant_exposition.value)
    const arrosage = categoryValidation(plant_watering.value)

    return Title &&
        scientificName &&
        price &&
        quantity &&
        category &&
        exposition &&
        arrosage
}

export function addPlant(update=false, plantID = -1)
{
    if (!validatePlantForm()) {
        return false
    }
    else
    {
        const plant_obj = {
            id: "",
            name: normalizeText(plant_title.value),
            scientificName: normalizeText(plant_scientificName.value),
            category: plant_category.value,
            exposition: plant_exposition.value,
            watering: plant_watering.value,
            quantity: parseInt(stock_quantity.value),
            price: parseFloat(unit_price.value),
            image: plant_image.value
        }
        
        if (update && plantID != -1) {
            plant_obj.id = plantID
            editPlantToState(plantID, plant_obj)
        }
        else
        {
            plant_obj.id = returnNextPlantID()
            addPlantToState(plant_obj)
        }
        setPlantsToLS(getPlnatsFromState())
    }
    return true
}