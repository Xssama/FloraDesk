import { state } from "../state/state.js"

const PLANTS_STORAGE_KEY = "FloraDesk_plants_v1"
export function getPlnatsFromLS()
{
    const data = JSON.parse(localStorage.getItem(PLANTS_STORAGE_KEY)) || null
    return data
}

export function setPlantsToLS(data)
{
    localStorage.setItem(PLANTS_STORAGE_KEY, JSON.stringify(data))
}

export function getPlnatsFromState()
{
    return state.plants
}
export function returnPlantFromState(plantID)
{
    const plant_selected = state.plants.find(element => 
        element.id == plantID
    )
    return plant_selected
}
export function setPlantsToState(data)
{
    state.plants.length = 0
    data.forEach(function(element){
        state.plants.push(element)
    })
}
export function addPlantToState(plant_obj)
{
    state.plants.push(plant_obj)
}
export function editPlantToState(plantID, plant_obj)
{
    const plant_selected = state.plants.find(element => 
        element.id == plantID
    )
    
    if (plant_selected != undefined) {
        plant_selected.name = plant_obj.name
        plant_selected.scientificName = plant_obj.scientificName
        plant_selected.price = plant_obj.price
        plant_selected.quantity = plant_obj.quantity
        plant_selected.category = plant_obj.category
        plant_selected.exposition = plant_obj.exposition
        plant_selected.watering = plant_obj.watering
        plant_selected.image = plant_obj.image
        return true   
    }

    return false
    
}

export function deletePlantFromState(plantID)
{
    const index = state.plants.findIndex(element => 
        element.id == plantID
    )
    if (index != -1) {
        state.plants.splice(index, 1)
        return true
    }
    return false
}

export function returnNextPlantID()
{
    if (state.plants.length === 0) {
        return "plt-001"
    }
    const lastID = state.plants[state.plants.length -1 ].id
    const NextPlantID_LastDigits = Number(lastID.slice(4, 7)) + 1
    const NextPlantid = 'plt-' + NextPlantID_LastDigits.toString().padStart(3, "0")
    return NextPlantid
}
