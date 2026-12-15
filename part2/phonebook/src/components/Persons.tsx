type Person = {
    id: number
    name: string
    number: string
}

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