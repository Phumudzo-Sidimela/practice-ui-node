import {
    fetchLocations,
    fetchCurrentWeather,
    fetchWeatherForecast
} from '../services/openweather.services.js';

function getCoordinates(req, res){
    const {lat, lon} = req.query;

    if(
        typeof lat !== 'string' || typeof lon !== 'string' ||
        lat.trim() === '' || lon.trim() === ''
    ){
        res.status(400).json({
            error: 'INVALID_COORDINATES',
            message: 'Latitude and longitude are required.'
        });

        return null;
    }

    const latitude = Number(lat);
    const longitude = Number(lat);

    if(
        !Number.isFinite(latitude) || latitude > 90 || latitude < -90 ||
        !Number.isFinite(longitude) || longitude > 180 || longitude < -180
    ){
        res.status(400).json({
            error: 'INVALID_COORDINATES',
            message: 'Invalid latitude or longitude.'
        });
        return null;
    }

    return {latitude, longitude};
}

export async function searchLocations(req, res){
    const city = req.query.city;

    if(
        typeof city !== 'string' ||
        city.trim().length < 2 ||
        city.length > 100
    ){
        return res.status(400).json({
            error: 'INVALID_CITY',
            message: 'Enter a valid city name.'
        });
    }

    const locations = await fetchLocations(city.trim());
    
    return res.status(200).json(locations);
}

export async function getCurrentWeather(req, res){
    const coordinates = getCoordinates(req, res);

    if(!coordinates) return;

    const weather = await fetchCurrentWeather(
        coordinates.latitude,
        coordinates.longitude
    );

    return res.status(200).json(weather);
}

export async function getWeatherForecast(req, res){
    const coordinates = getCoordinates(req, res);

    if(!coordinates) return;

    const forecast = await fetchWeatherForecast(
        coordinates.latitude,
        coordinates.longitude
    );

    return res.status(200).json(forecast);
}