const Course = ({ course }: { course: {
    name: string,
    parts: {
        name: string,
        exercises: number,
        id: number
    }[]
} }) => {
    console.log(course)
    return (
        <div>
            <h1>{course.name}</h1>
            {course.parts.map(part => (
                <p key={part.id}>{part.name} {part.exercises}</p>
            ))}
        </div>
    )
}

export default Course