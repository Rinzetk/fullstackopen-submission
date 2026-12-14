const Header = (props: { course: string }) => {
  return (
      <h1>{props.course}</h1>
  )
}

const App = () => {
  const course = 'Half Stack application development'

  return (
    <div>
      <Header course={course} />
    </div>
  )
}

export default App