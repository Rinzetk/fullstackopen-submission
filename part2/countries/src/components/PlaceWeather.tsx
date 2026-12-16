import { useState, useEffect } from 'react';
import type { WeatherData } from '../types/weatherdata';
import weatherService from '../services/weather';

const CountryWeather = ({ place }: {place: string }) => {
const [weatherData, setWeatherData] = useState<WeatherData | null>(null)

  useEffect(() => {
    const fetchWeatherData = async () => {
      weatherService.getAll(place)
        .then(response => {
          setWeatherData(response.data);
        })
        .catch(error => {
          console.error('Error fetching weather data:', error);
        });
    };
    fetchWeatherData();
  }, [place]);

  if (!weatherData) {
    return <p>Loading weather data...</p>;
  }

  return (
    console.log('Weather data:', weatherData),
    <div>
      <h2>Weather in {place}</h2>
      <p>Temperature: {weatherData.main.temp} °C</p>
      <img src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} alt="Weather icon" />
      <p>Wind: {weatherData.wind.speed} m/s</p>
    </div>
  );
};

export default CountryWeather;