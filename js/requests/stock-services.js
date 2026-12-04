import { request } from "./request.js"
import { getPlnatsFromLS } from "../storage/plants-storage.js"

export async function getPlants()
{
    const data = getPlnatsFromLS()
    if (data == null) {
        try {
            const PlantsData = await request('../../db-plants.json')
            
            return PlantsData.plants
        } catch (error) {
            throw error
        }
    }
    else {
        return data
    }
}