import {Router} from 'express';

import {
    searchLocations,
    getCurrentWeather,
    getWeatherForecast
} from '../controllers/weather.controller';

const router = Router();

router.get("/locations", searchLocations);
router.get("/weather/current", getCurrentWeather);
router.get("/weather/forecast", getWeatherForecast);

export default router;