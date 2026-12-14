import { useState } from 'react'

const Button = ({ onClick, text }: { onClick: () => void; text: string }) => (
  <button onClick={onClick}>
    {text}
  </button>
)

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <>
    <section>
      <h2>give feedback</h2>
      <Button onClick={() => setGood(good + 1)} text="good" />
      <Button onClick={() => setNeutral(neutral + 1)} text="neutral" />
      <Button onClick={() => setBad(bad + 1)} text="bad" />
    </section>
    <section>
      <h2>statistics</h2>
      <p>
        good: {good}<br/>
        neutral: {neutral}<br/>
        bad: {bad}
      </p>
    </section>
    </>
  )
}

export default App