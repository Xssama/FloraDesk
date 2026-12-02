const card_template = document.getElementById('stock-card-template')
const stocks_liste = document.getElementById('stocks-list')
export function createStockCard(stock_obj)
{
    const card = card_template.content.cloneNode(true)

    card.querySelector('.stock-image').src = stock_obj.image
    card.querySelector('.stock-name').textContent = stock_obj.name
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
    stocks_liste.appendChild(card)
}