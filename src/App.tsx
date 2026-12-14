const Header = (props: { course: string }) => {
  return (
      <h1>{props.course}</h1>
  )
}

const Part = (props: { part: string, exercises: number }) => {
  return (
    <p>
      {props.part} {props.exercises}
    </p>
  )
}

const Content = () => {
  return (
    <div>
      <Part part="Fundamentals of React" exercises={10} />
      <Part part="Using props to pass data" exercises={7} />
      <Part part="State of a component" exercises={14} />
    </div>
  )
}

const App = () => {
  return (
    <div>
      <Header course={'Half Stack application development'} />
      <Content />
      {/* <Total ... /> */}
    </div>
  )
}

export default App