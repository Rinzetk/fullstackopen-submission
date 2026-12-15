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
            <p><strong>Total of {course.parts.reduce((sum, part) => sum + part.exercises, 0)} exercises</strong></p>
        </div>
    )
}

export default Course