import { request } from "./request.js"
export async function getSearchedLocation(searchinput, country="Morocco")
{
    const reponse = await request(`https://geocoding-api.open-meteo.com/v1/search?name=${searchinput},${country}`)
    
    if (!reponse.results) {
        return null
    }
    return reponse.results
}

export async function getLocationWeather(locationData_obj) {
    const reponse = await request(`https://api.open-meteo.com/v1/forecast?latitude=${locationData_obj.latitude}&longitude=${locationData_obj.longitude}&daily=temperature_2m_max,precipitation_probability_max,wind_speed_10m_max&current=temperature_2m,precipitation,rain,wind_speed_10m`)
    return reponse
}


