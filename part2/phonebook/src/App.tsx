import { useState, useEffect } from 'react'
import type { Person } from './types/person'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import personsService from './services/persons'
import Notification from './components/Notification'

const App = () => {
  const [persons, setPersons] = useState<Person[]>([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filtername, setFilterName] = useState('')
  const [notificationMessage, setNotificationMessage] = useState('')
  const [notificationType, setNotificationType] = useState<'success' | 'error' | 'hide'>('hide')

  const emptyNotification = () => {
    setTimeout(() => {
      setNotificationMessage('')
      setNotificationType('hide')
    }, 5000)
  }

  const personsData = () => {
    personsService
      .getAll()
      .then(response  => {
        setPersons(response.data)
      }).catch(error => {
        console.error('Error fetching persons:', error)
        setNotificationMessage('Error fetching persons')
        setNotificationType('error')
      }).finally(() => {
        emptyNotification()
      })
  }
  useEffect(personsData, [])
  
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
          setNotificationMessage(`Updated ${newName}`)
          setNotificationType('success')
        })
        .catch(error => {
          console.error(`Error updating ${newName}:`, error)
          setNotificationMessage(`Error updating ${newName}`)
          setNotificationType('error')
          setPersons(persons.filter(p => p.name !== newName))
        }).finally(() => {
          emptyNotification()
        })
    } else {
      personsService
        .create(personObject)
        .then(response => {
          setPersons(persons.concat(response.data))
          setNotificationMessage(`Added ${newName}`)
          setNotificationType('success')
        }).catch(error => {
          console.error(`Error adding ${newName}:`, error)
          setNotificationMessage(`Error adding ${newName}`)
          setNotificationType('error')
        }).finally(() => {
          emptyNotification()
        })
    }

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
            setNotificationMessage(`Deleted ${name}`)
            setNotificationType('success')
        })
        .catch(error => {
            console.error(`Error deleting ${name}:`, error)
            setNotificationMessage(`Information of ${name} has already been removed from server`)
            setNotificationType('error')
            setPersons(persons.filter(p => p.name !== name))
        }).finally(() => {
          emptyNotification()
        })
  }

  return (
    <div>
      <h1>Phonebook</h1>
      <Notification message={notificationMessage} type={notificationType} />
      <Filter filtername={filtername} handleFilterNameChange={handleFilterNameChange} />
      <h2>Add a new person</h2>
      <PersonForm addPerson={addPerson} newName={newName} handleNameChange={handleNameChange} newNumber={newNumber} handleNumberChange={handleNumberChange} />
      <h2>Numbers</h2>
      <Persons persons={filteredpersons} deletePerson={deletePerson} />
    </div>
  )
}

export default App