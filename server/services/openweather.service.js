const BASE_URL = 'https://api.openweathermap.org';

async function requestOpenWeather(path, params = {}){
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if(!apiKey){
        const error = new Error('OpenWeather API key is missing.');
        error.status = 500;
        throw error;
    }

    const url = new URL(path, BASE_URL);

    url.searchParams.set('appid', apiKey);

    for(const [key, value] of Object.entries(params)){
        url.searchParams.set(key, String(value));
    }

    let response;

    try{
        response = await fetch(url, {
            signal: AbortSignal.timeout(10000)
        });
    } catch(cause){
        const error = new Error('OpenWeather request itmed out or failed.',{
            cause
        });
        error.status = cause?.name === 'TimeoutError' ? 504 : 502;
        throw error;
    }

    if(!response.ok){
        const error = new Error('OpenWeather API request failed.');

        error.status = response.status === 429
            ? 429 : response.status === 401
            ? 500 : 502;

        throw error;
    }

    return response.json();
}

export async function fetchLocations(city){
  const data = await requestOpenWeather(
    '/geo/1.0/direct',
    {
      q: city,
      limit: 5
    }
  );

  return data.map(location =>({
    name: location.name,
    country: location.country,
    state: location.state ?? null,
    lat: location.lat,
    lon: location.lon
  }));
}

export async function fetchCurrentWeather(lat, lon){
  const data = await requestOpenWeather(
    '/data/2.5/weather',
    {
      lat,
      lon,
      units: 'metric'
    }
  );

  return {
    temparature: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity:data.main.humidity,
    windSpeed: Number((data.wind.speed * 3.6).toFixed(1)),
    description: data.weather[0].description,
    icon: data.weather[0].icon
  };
}

export async function fetchWeatherForecast(lat, lon){
  const data = await requestOpenWeather(
    '/data/2.5/forecast',
    {
      lat,
      lon,
      units: 'metric'
    }
  );

  return {
    timezoneOffset: data.city.timezone,
    items: data.list.map(item =>({
      timestamp: item.dt,
      temparature: item.main.temp,
      rainProbability: Math.round((item.pop ?? 0) * 100),
      windSpeed: Number((item.wind.speed * 3.6).toFixed(1)),
      description: item.weather[0].description,
      icon: item.weather[0].icon
    }))
  };
}
