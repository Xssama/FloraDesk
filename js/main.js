//plants
import { showConfirmationDialog } from "./confirm-dialog.js";
import { initDialog, renderPage } from "./rendering/render-page.js"
import { addPlant, validatePlantForm } from "./add-update-plant.js";
import { ShowfilterPlantsCards } from "./rendering/render-page.js";
import { deletePlantFromState, getPlnatsFromState, returnPlantFromState, setPlantsToLS } from "./storage/plants-storage.js";
import {renderdashboard} from "./rendering/render-dashboard.js"

await renderPage()
const add_plant_dialog = document.getElementById('add-plant-dialog')
const plant_adding_form = document.getElementById('plant-adding-form')

const add_plant_btns = document.querySelectorAll('.add-plant-btn')
const cancel_dialog_btns = document.querySelectorAll('#cancel-plant-dialog, #close-dialog')

const stocks_list = document.getElementById('stocks-list')

cancel_dialog_btns.forEach(function(btn){
    btn.addEventListener('click', () => {
        add_plant_dialog.close()
    })
})

add_plant_btns.forEach(function(btn){
        btn.addEventListener('click', () => {
            initDialog(add_plant_dialog)
  }
    )
})
function disableFormControllers()
{
    const form = add_plant_dialog.querySelector("form")
    const formControlers = [...form.elements]
    formControlers.forEach(function(element){
        if (element.getAttribute('id') != "close-dialog" && element.getAttribute('id') != "cancel-plant-dialog" ) {
            element.disabled = true
        }
    })
}
plant_adding_form.addEventListener('submit', function(event){
    event.preventDefault()
    
    if (!validatePlantForm()) {
        return
    }
    const update_plant_id = plant_adding_form.querySelector('#update-plant-id').value
    
    if (update_plant_id != '') {
        addPlant(true, returnPlantFromState(update_plant_id).id)        
    }
    else
    {
        addPlant()
    }
    disableFormControllers()
    ShowfilterPlantsCards()
    renderdashboard()
})


async function handleStockListeEvents(event)
{
    const button = event.target.closest('button[data-action="edit-plant"], button[data-action="delete-plant"]')
    if (!button) {
        return
    }
    const plantID = button.closest('article').getAttribute('plant-id')
    
    const plant_Obj = returnPlantFromState(plantID)
    
    
    if (button.getAttribute('data-action') === "edit-plant") {
        initDialog(add_plant_dialog, plant_Obj)
    }
    else if (button.getAttribute('data-action') === "delete-plant") {
        const confirmation_result = await showConfirmationDialog({
            title: 'Suppression d\'une plante',
            message: `Êtes-vous sûr de vouloir supprimer cet plante: ${plant_Obj.name}?`,
            cancelText: 'Cancel',
            confirmText: 'supprimer'
        })
        
        if (confirmation_result) {
            deletePlantFromState(plantID)
            setPlantsToLS(getPlnatsFromState())
            ShowfilterPlantsCards()
        }
    }
    
}

stocks_list.addEventListener('click', handleStockListeEvents)

//weather
import { searchTheLocationWeather } from "./rendering/render-weather.js"; 
let searchTimeOut = null
const search_location = document.getElementById('search-location')
search_location.addEventListener('input', () => {
    clearTimeout(searchTimeOut)

    searchTimeOut = setTimeout(function(){
        searchTheLocationWeather(search_location.value)
    }, 500)
})