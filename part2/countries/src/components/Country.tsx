import ShowCountryButton from './ShowCountryButton';
import PlaceWeather from './PlaceWeather';

const countryList = ({ countries, showCountry }: {
  countries: {
    name: { common: string }
    capital: string
    area: number
    languages: { [key: string]: string }
    flags: { png: string }
    cca3: string
  }[]
  showCountry: (countryName: string) => void
}) => {
  if (countries.length === 0) {
    return <p>No countries found.</p>
  } else if (countries.length > 10) {
    return <p>Too many matches, specify another filter.</p>
  } else if (countries.length === 1) {
    const country = countries[0]
    return (
      <div>
        <h1>{country.name.common}</h1>
        <p>
          {country.capital?.[0] && (
            <>
              Capital: {country.capital?.[0]}<br/>
            </>
          )}
          Area: {country.area} km²<br/>
        </p>
        {country.languages && (
          <>
            <h2>Languages:</h2>
            <ul>
              {Object.values(country.languages).map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
          </>
        )}
        <img src={country.flags.png} alt={`Flag of ${country.name.common}`} />
        {country.capital?.[0] && (
          <PlaceWeather place={country.capital?.[0]} />
        )}
      </div>
    )
  } else {
    return (
      <ul>
        {countries.map((country) => (
          <li key={country.cca3}>
            {country.name.common} <ShowCountryButton country={country.name.common} showCountry={showCountry} />
          </li>
        ))}
      </ul>
    )
  }
}

export default countryList