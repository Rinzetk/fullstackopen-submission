import type { Person } from '../types/person'

const Persons = ({ persons }: { persons: Person[] }) => {
    return (
        <div>
            {persons.map(person => (
                <p key={person.id}>
                    {person.name} {person.number}
                </p>
            ))}
        </div>
    )
}

export default Persons