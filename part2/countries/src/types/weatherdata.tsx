export type WeatherData = {
  main: { temp: number }
  weather: { description: string, icon: string }[]
  wind: { speed: number }
}