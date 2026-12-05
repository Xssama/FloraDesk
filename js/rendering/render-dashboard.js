import {getPlnatsFromState} from '../storage/plants-storage.js'
import { totalUnitsInStock, stockTotalValue, numberOfRefrences } from '../calculations.js'
const refrences_numbers = document.getElementById('refrences-numbers')
const total_units_value = document.getElementById('total-units-value')
const total_stock_value = document.getElementById('total-stock-value')
export function renderdashboard(palnts_arr=null)
{
    if (palnts_arr == null) {
        palnts_arr = getPlnatsFromState()
    }
    refrences_numbers.textContent = numberOfRefrences(palnts_arr)
    total_units_value.textContent = totalUnitsInStock(palnts_arr)
    total_stock_value.textContent = stockTotalValue(palnts_arr)

}