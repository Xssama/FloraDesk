import { applyFilters, applySorting, createStockCard } from "./render-stock.js";
import { getPlants } from "../requests/stock-services.js";
import { setPlantsToState, getPlnatsFromState } from "../storage/plants-storage.js";
import { searchTheLocationWeather } from "./render-weather.js";
import { renderdashboard } from "./render-dashboard.js";

const empty_search = document.getElementById('empty-search')
const network_failed = document.getElementById('network-failed')
const loading_state = document.getElementById('loading-state')
const catalogue_empty = document.getElementById('catalogue-empty')
const other_errors = document.getElementById('other-errors')

const search_input = document.getElementById('plants-search')
const plants_categories = document.getElementById('select-plant-category')
const plants_sorts = document.getElementById('plants-sorts')

const resetPlantsFiltersBtns = document.querySelectorAll('.reset-filtres')
const stocks_liste = document.getElementById('stocks-list')
const retry_network_error = document.getElementById('retry-network-error')

export function initDialog(dialog_element, plantToUpdate_obj = null)
{
    const form = dialog_element.querySelector('form')
    const errorParagraphs = form.querySelectorAll('p')
    errorParagraphs.forEach(function(paragraph){
        paragraph.textContent = ''
        paragraph.classList.add('hidden')
    })

    let formElements = [...form.elements]

    formElements.forEach(function(element){
        element.disabled = false
        
        if (element.tagName === "INPUT" || element.tagName === 'SELECT') {
            element.value = ''
        }
    })    

    if (plantToUpdate_obj != null)
    {
            form.querySelector('#update-plant-id').value = plantToUpdate_obj.id
            form.querySelector('#plant-title').value = plantToUpdate_obj.name
            form.querySelector('#plant-scientificName').value = plantToUpdate_obj.scientificName
            form.querySelector('#unit-price').value = plantToUpdate_obj.price
            form.querySelector('#stock-quantity').value = plantToUpdate_obj.quantity
            form.querySelector('#plant-category').value = plantToUpdate_obj.category
            form.querySelector('#plant-exposition').value = plantToUpdate_obj.exposition
            form.querySelector('#plant-watering').value = plantToUpdate_obj.watering
            form.querySelector('#plant-image').value = plantToUpdate_obj.image
    }
    dialog_element.showModal()
}
function hideAllMessages()
{
    loading_state.classList.add('hidden')
    network_failed.classList.add('hidden')
    empty_search.classList.add('hidden')
    catalogue_empty.classList.add('hidden')
    other_errors.classList.add('hidden')
    
}

function AddCardsToListe(arr)
{
    stocks_liste.replaceChildren()
    arr.forEach(function(ele){
        const card = createStockCard(ele)
        stocks_liste.appendChild(card)
    })
}
export async function LoadStocksCards()
{
    hideAllMessages()
    loading_state.classList.remove('hidden')

    try {
        const plantsData = await getPlants()
      
        setPlantsToState(plantsData)
        loading_state.classList.add('hidden')
        if (plantsData.length == 0) {
            catalogue_empty.classList.remove('hidden')
            AddCardsToListe(plantsData)
            return
        }
        let stocksDataToShow = applyFiltersAndSorting(plantsData)
        if (stocksDataToShow.length == 0) {
            empty_search.classList.remove('hidden')
            AddCardsToListe(stocksDataToShow)
            return
        }

        AddCardsToListe(stocksDataToShow)
    } catch (error) {
        console.log(error);
        
        loading_state.classList.add('hidden')
        if (error.type == 'network') {
            network_failed.classList.remove('hidden')
        }else {
            other_errors.classList.remove('hidden')
        }
        
    }
}
function applyFiltersAndSorting(arr)
{
    let filtredData = applyFilters(arr, search_input.value, plants_categories.value)
    filtredData = applySorting(filtredData, plants_sorts.value)

    return filtredData
}
export function ShowfilterPlantsCards(Plants_data = null)
{
    if (Plants_data == null) {
        Plants_data = getPlnatsFromState()
    }
    let stocksDataToShow = applyFiltersAndSorting(Plants_data)
        if (stocksDataToShow.length == 0) {
            empty_search.classList.remove('hidden')
            AddCardsToListe(stocksDataToShow)
            return
        }
        AddCardsToListe(stocksDataToShow)   
}
export function resetFilters()
{
    search_input.value = ''
    plants_categories.value = ''
    ShowfilterPlantsCards(getPlnatsFromState())
    empty_search.classList.add('hidden')
}
resetPlantsFiltersBtns.forEach(function(btn){
    btn.addEventListener('click', resetFilters)
})
retry_network_error.addEventListener('click', renderPage)
search_input.addEventListener('input', async function () {
    ShowfilterPlantsCards(getPlnatsFromState())   
})
plants_categories.addEventListener('change', async function () {
    ShowfilterPlantsCards(getPlnatsFromState())
})
plants_sorts.addEventListener('change', async function () {
    ShowfilterPlantsCards(getPlnatsFromState())
})
export async function renderPage()
{
    searchTheLocationWeather('Nador')
    await LoadStocksCards()
    renderdashboard()
}