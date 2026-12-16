import axios from 'axios'

const baseUrl = 'https://api.openweathermap.org/data/2.5/weather?q=${capital}&appid=${apiKey}&units=metric'
const apiKey = import.meta.env.VITE_OPEN_WEATHER_API_KEY

const getWeatherForPlace = (capital: string) => {
  return axios.get(baseUrl.replace('${capital}', capital).replace('${apiKey}', apiKey))
}

export default { 
  getWeatherForPlace: getWeatherForPlace
}