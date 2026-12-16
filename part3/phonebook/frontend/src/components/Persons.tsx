import type { Person } from '../types/person'

const Persons = ({ persons, deletePerson }: { persons: Person[]; deletePerson: (id: string, name: string) => void }) => {
    return (
        <div>
            {persons.map(person => (
                <p key={person.id}>
                    {person.name} {person.number}
                    <button onClick={() => deletePerson(person.id, person.name)}>Delete</button>
                </p>
            ))}
        </div>
    )
}

export default Persons