import { useState, useEffect } from 'react'
import type { Person } from './types/person'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import personsService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState<Person[]>([])
  const personsData = () => {
    personsService
      .getAll()
      .then(response  => {
        setPersons(response.data)
      })
  }
  useEffect(personsData, [])
  
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filtername, setFilterName] = useState('')

  const addPerson = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const personObject = {
      name: newName as string,
      number: newNumber as string
    }

    if (persons.some(person => person.name === newName)) {
      if (!window.confirm(`${newName} is already in the phonebook. Replace the old number?`)) return
      personsService
        .update(persons.find(person => person.name === newName)?.id as string, personObject)
        .then(response => {
          setPersons(persons.map(person => person.name === newName ? response.data : person))
        })
        .catch(error => {
          console.error(`Error updating ${newName}:`, error)
        })
      setNewName('')
      setNewNumber('')
      return
    }

    personsService
      .create(personObject)
      .then(response => {
        setPersons(persons.concat(response.data))
      })

    setNewName('')
    setNewNumber('')
  }

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNewNumber(event.target.value)
  }

  const filteredpersons = persons.filter(person => person.name.toLowerCase().includes(filtername.toLowerCase()))
  const handleFilterNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFilterName(event.target.value)
  }

  const deletePerson = (id: string, name: string) => {
    if (!window.confirm(`Delete ${name}?`)) return
    personsService
        .remove(id)
        .then(() => {
            setPersons(persons.filter(person => person.id !== id))
        })
        .catch(error => {
            console.error(`Error deleting ${name}:`, error)
        })
  }

  return (
    <div>
      <h1>Phonebook</h1>
      <Filter filtername={filtername} handleFilterNameChange={handleFilterNameChange} />
      <h2>Add a new person</h2>
      <PersonForm addPerson={addPerson} newName={newName} handleNameChange={handleNameChange} newNumber={newNumber} handleNumberChange={handleNumberChange} />
      <h2>Numbers</h2>
      <Persons persons={filteredpersons} deletePerson={deletePerson} />
    </div>
  )
}

export default App