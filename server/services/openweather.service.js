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