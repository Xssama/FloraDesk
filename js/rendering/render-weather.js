import { getLocationWeather, getSearchedLocation } from "../requests/weather-request.js";
import { normalizeText } from "../utils.js";

const weather_location_name = document.getElementById('weather-location-name')
const temperature_degre = document.getElementById('temperature-degre')
const temperature_unit = document.getElementById('temperature-unit')
const weather_description = document.getElementById('weather-description')
const wind_speed_value = document.getElementById('wind-speed-value')
const wind_speed_unit = document.getElementById('wind-speed-unit')
const precipitation_value = document.getElementById('precipitation-value')
const precipitation_unit = document.getElementById('precipitation-unit')

function renderWeatherCard(weather_obj=null){
    if (!weather_obj) {
        console.log('not yet implemented!');
        return
    }
    weather_location_name.textContent = weather_obj.name
    temperature_degre.textContent = weather_obj.tempDegre
    temperature_unit.textContent = weather_obj.tempUnit
    weather_description.textContent = "not yet implemented"
    wind_speed_value.textContent = weather_obj.windSpeed
    wind_speed_unit.textContent = weather_obj.windUnit
    precipitation_value.textContent = weather_obj.precipitation
    precipitation_unit.textContent = weather_obj.precipitationUnit
}

export async function searchTheLocationWeather(searchInput)
{
    const normalizedInput = normalizeText(searchInput)
    try {
        console.log('hey');
        
        const locationData = await getSearchedLocation(normalizedInput)
        if (!locationData) {
            renderWeatherCard(null)
            return
        }
        const firstLocationResult = locationData[0]
        const locationWeather = await getLocationWeather(firstLocationResult)
        const weatherDataObj = {
            name: firstLocationResult.name + ', ' + firstLocationResult.country,
            tempDegre:  locationWeather.current.temperature_2m,
            tempUnit:  locationWeather.current_units.temperature_2m,
            windSpeed:  locationWeather.current.wind_speed_10m,
            windUnit:  locationWeather.current_units.wind_speed_10m,
            precipitation:  locationWeather.current.precipitation,
            precipitationUnit:  locationWeather.current_units.precipitation,

        }
        renderWeatherCard(weatherDataObj)
        console.log("location: ",locationData[0])
        console.log("weather: ",locationWeather)
        console.log("object: ", weatherDataObj);
        
    } catch (error) {
        console.log(error);
        
    }
}

