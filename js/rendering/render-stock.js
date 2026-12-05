import { filterByCategory, filterBySearch } from "../filters/filter-stock.js"
import { sortByName, sortByPrice, sortByQuantity } from "../sorts/sort-stocks.js"

const card_template = document.getElementById('stock-card-template')
export function createStockCard(stock_obj)
{
    const card = card_template.content.cloneNode(true)
    
    card.querySelector('article').setAttribute('plant-id', stock_obj.id)
    card.querySelector('.stock-image').src = (stock_obj.image != '' ? stock_obj.image : '../assets/images/image-non-disponible.webp')  
    card.querySelector('.stock-name').textContent = stock_obj.name
    card.querySelector('.stock-scientific-name').textContent = stock_obj.scientificName
    card.querySelector('.stock-category').textContent = stock_obj.category

    const price_element = card.querySelector('.unit-price')
    price_element.textContent = stock_obj.price
    const quantity_element = card.querySelector('.stock-quantite')
    quantity_element.textContent = stock_obj.quantity

    const stock_status = card.querySelector('.stock-status')
    if (stock_obj.quantity <= 5 ) {
        stock_status.textContent = 'stock critique'
        stock_status.classList.add('critical-status')
        stock_status.classList.remove('normal-status')
        quantity_element.classList.add('text-red-800')
    }
    else {
        stock_status.textContent = 'stock positive'
        stock_status.classList.add('normal-status')
        stock_status.classList.remove('critical-status')
        quantity_element.classList.add('text-green-800')
    }
    return card
}

export function applySorting(stock_arr, sortValue)
{   
    switch (sortValue) {
        case 'name-asc':
            return sortByName(stock_arr)
        case 'name-desc':
            return sortByName(stock_arr, 'desc')
        case 'price-asc':
            return sortByPrice(stock_arr)
        case 'price-desc':
            return sortByPrice(stock_arr, 'desc')
        case 'quantity-asc':
            return sortByQuantity(stock_arr)
        case 'quantity-desc':
            return sortByQuantity(stock_arr, 'desc')
        default:
            return stock_arr;
    }
}

export function applyFilters(stocks_arr, searchInput='', category='')
{
    let filtredTable = stocks_arr
    
    if (searchInput != '') {
        filtredTable = filterBySearch(filtredTable, searchInput)
    }
    if (category != '') {
        filtredTable = filterByCategory(filtredTable, category)
    }
    return filtredTable
}