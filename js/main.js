import { request } from "./requests/request.js";
import { createStockCard } from "./rendering/render-stock.js";
import { filterByCategory, filterBySearch } from "./filters/filter-stock.js";
import { sortByName, sortByPrice } from "./sorts/sort-stocks.js";
import { LoadStocksCards } from "./rendering/render-page.js";

await LoadStocksCards()

// // const filtredData = filterByCategory(data.plants, 'Succulente')
// // console.log(filtredData);

// // const sortedData = sortByPrice(data.plants)
// data.forEach(function(element){
//     createStockCard(element)
// })

// // function returnCatgories(plants)
// // {
// //     const unique = []
// //     plants.filter((plant) => {
// //         if (!unique.includes(plant.category)) {
// //             unique.push(plant.category)
// //         }
// //     })
// //     return unique
// // }

// //console.log(returnCatgories(data.plants));
