import { getLocationWeather, getSearchedLocation } from "../requests/weather-request.js";
import { normalizeText } from "../utils.js";

const weather_location_name = document.getElementById('weather-location-name')
const temperature_degre = document.getElementById('temperature-degre')
const temperature_unit = document.getElementById('temperature-unit')
const wind_speed_value = document.getElementById('wind-speed-value')
const wind_speed_unit = document.getElementById('wind-speed-unit')
const precipitation_value = document.getElementById('precipitation-value')
const precipitation_unit = document.getElementById('precipitation-unit')
const location_search_empty = document.getElementById('location-search-empty')
const weather_article = document.getElementById('weather-article')
const weather_advice = document.getElementById('weather-advice')

function renderWeatherCard(weather_obj=null){
    if (!weather_obj) {
        location_search_empty.classList.remove('hidden')
        weather_article.classList.add('hidden')
        return
    }

    location_search_empty.classList.add('hidden')
    weather_article.classList.remove('hidden')
    weather_location_name.textContent = weather_obj.name
    temperature_degre.textContent = weather_obj.tempDegre
    temperature_unit.textContent = weather_obj.tempUnit
    weather_advice.textContent = weather_obj.advice
    wind_speed_value.textContent = weather_obj.windSpeed
    wind_speed_unit.textContent = weather_obj.windUnit
    precipitation_value.textContent = weather_obj.precipitation
    precipitation_unit.textContent = weather_obj.precipitationUnit
}

export async function searchTheLocationWeather(searchInput)
{
    const normalizedInput =  normalizeText(searchInput)
    try {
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
            advice : returnAdvice(locationWeather.daily.temperature_2m_max[0], locationWeather.daily.precipitation_probability_max[0], locationWeather.daily.wind_speed_10m_max[0])
        }
        
        renderWeatherCard(weatherDataObj)
        
    } catch (error) {
        console.log(error);
        renderWeatherCard(null)
    }
}

function returnAdvice(tempDegMax, precipitation_prob_max, wind_prob_max)
{
    
    if (tempDegMax >= 30) {
        return "Surveillez l’humidité du sol et arrosez si nécessaire pendant les heures les plus fraîches."
    }
    else if (precipitation_prob_max >= 60) {
        return "Vérifiez les précipitations prévues et l’état du sol avant d’arroser les plantes en extérieur."
    }
    else if (wind_prob_max >= 30) {
        return "Surveillez la perte d’humidité, en particulier dans les pots exposés au vent."
    }
    else
    {
        return "Maintenez les soins habituels selon les besoins des plantes."
    }
}