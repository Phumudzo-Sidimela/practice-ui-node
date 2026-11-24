export interface Location{
    name: string;
    country: string;
    lat: number;
    lon: number;
}

export interface CurrentWeather{
    temperature: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    description: string;
    icon: string;
}

export interface ForecastItem{
    timestamp: number;
    temperature: number;
    rainProbability: number;
    windSpeed: number;
    description: string;
    icon: string;
}

export interface WeatherForecast{
    timezoneOffset: number;
    items: ForecastItem[];
}