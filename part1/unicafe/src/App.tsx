import { useState } from 'react'

const Button = ({ onClick, text }: { onClick: () => void; text: string }) => (
  <button onClick={onClick}>
    {text}
  </button>
)

const StatisticLine = ({ text, value, unit }: { text: string; value: number; unit?: string }) => (
  <tr>
    <td>{text}</td>
    <td>{value} {unit}</td>
  </tr>
)

const Statistics = ({ good, neutral, bad }: { good: number; neutral: number; bad: number }) => {
  const all = good + neutral + bad
  const average = (good - bad) / all || 0
  const positive = (good / all) * 100 || 0

  if (all === 0) {
    return <p>No feedback given</p>
  }

  return (
    <section>
      <h2>statistics</h2>
      <table>
        <tbody>
          <StatisticLine text="good" value={good} />
          <StatisticLine text="neutral" value={neutral} />
          <StatisticLine text="bad" value={bad} />
          <StatisticLine text="all" value={all} />
          <StatisticLine text="average" value={average} />
          <StatisticLine text="positive" value={positive} unit="%" />
        </tbody>
      </table>
    </section>
  )
}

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
      <Statistics good={good} neutral={neutral} bad={bad} />
    </>
  )
}

export default App