import { applyFilters, applySorting, createStockCard } from "./render-stock.js";
import { getPlants } from "../requests/stock-services.js";

const empty_search = document.getElementById('empty-search')
const network_failed = document.getElementById('network-failed')
const loading_state = document.getElementById('loading-state')
const catalogue_empty = document.getElementById('catalogue-empty')
const other_errors = document.getElementById('other-errors')

const search_input = document.getElementById('plants-search')
const plants_categories = document.getElementById('select-plant-category')
const plants_sorts = document.getElementById('plants-sorts')

const stocks_liste = document.getElementById('stocks-list')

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
        loading_state.classList.add('hidden')
        if (plantsData.length == 0) {
            catalogue_empty.classList.remove('hidden')
            AddCardsToListe(plantsData)
            return
        }
        let stocksDataToShow = applyFilters(plantsData, search_input.value, plants_categories.value)
        if (stocksDataToShow.length == 0) {
            empty_search.classList.remove('hidden')
            AddCardsToListe(stocksDataToShow)
            return
        }
        stocksDataToShow = applySorting(stocksDataToShow, plants_sorts.value)

        AddCardsToListe(stocksDataToShow)
    } catch (error) {
        loading_state.classList.add('hidden')
        if (error.type == 'network') {
            network_failed.classList.remove('hidden')
        }else {
            other_errors.classList.remove('hidden')
        }
        
    }
}

search_input.addEventListener('input', async function () {
    await LoadStocksCards()    
})
plants_categories.addEventListener('change', async function () {
    await LoadStocksCards()
})
plants_sorts.addEventListener('change', async function () {
    await LoadStocksCards()
})
export function renderPage()
{

}