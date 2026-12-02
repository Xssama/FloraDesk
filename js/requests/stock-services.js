import { request } from "./request.js"

const PLANTS_STORAGE_KEY = "FloraDesk_plants_v1"
export async function getPlants()
{
    if (localStorage.getItem(PLANTS_STORAGE_KEY) == null) {
        try {
            const PlantsData = await request('../../db-plants.json')
            
            return PlantsData.plants
        } catch (error) {
            throw error
        }
    }
    else {
        return JSON.parse(localStorage.getItem(PLANTS_STORAGE_KEY)) || []
    }
}