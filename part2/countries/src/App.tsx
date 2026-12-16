import { useState, useEffect } from 'react'
import countriesService from './services/countries'
import CountryList from './components/Country'


function App() {
  const [ countries, setCountries] = useState([])
  const [ filteredCountries, setFilteredCountries] = useState([])
  const [ searchTerm, setSearchTerm] = useState('')
  const fetchCountries = () => {
    countriesService.getAll()
      .then(response => {
        setCountries(response.data)
      })
      .catch(error => {
      console.error('Error fetching countries:', error)
    })
  }

  useEffect(() => {
    fetchCountries()
  }, [])

  const findCountry = (event: React.ChangeEvent<HTMLInputElement>) => {
    const searchQuery = event.target.value
    setSearchTerm(searchQuery)
    if (searchQuery === '') {
      setFilteredCountries([])
      return
    }
    const filtered = countries.filter((country: { name: { common: string } }) =>
      country.name.common.toLowerCase().includes(searchQuery.toLowerCase())
    )
    if (filtered.length > 10) {
      console.log('Too many matches, :', filtered[0])
      return
    }
    setFilteredCountries(filtered)
  }

  const showCountry = (countryName: string) => {
    const country = countries.find((c: { name: { common: string } }) => c.name.common === countryName)
    if (country) {
      setFilteredCountries([country])
    }
  }

  return (
    <div>
      <label htmlFor="countries">
        find countries <input value={searchTerm} onChange={findCountry} id="countries" />
      </label>
      <CountryList countries={filteredCountries} showCountry={showCountry} />
    </div>
  )
}

export default App
