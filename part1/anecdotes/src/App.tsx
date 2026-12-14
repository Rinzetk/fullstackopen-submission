import { useState } from 'react'

const Button = ({ onClick, text }: { onClick: () => void; text: string }) => (
  <button onClick={onClick}>
    {text}
  </button>
)

const MostVoted = ({ voteCount, anecdotes }: { voteCount: number[]; anecdotes: string[] }) => {
  const maxVotes = Math.max(...voteCount)
  const mostVotedIndex = voteCount.indexOf(maxVotes)

  if (maxVotes === 0) {
    return (
      <div>
        <h2>Anecdote with most votes</h2>
        <p>No votes yet</p>
      </div>
    )
  }

  return (
    <div>
      <h2>Anecdote with most votes</h2>
      <p>{anecdotes[mostVotedIndex]}</p>
      <p>has {maxVotes} votes</p>
    </div>
  )
}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const [selected, setSelected] = useState(0)
  const votes = Array(anecdotes.length).fill(0) as number[]
  const [voteCount, setVoteCount] = useState(votes)

  const handleVote = (selected: number) => {
    setVoteCount((currentVotes) => {
      const copy = [...currentVotes]
      copy[selected] += 1
      return copy
    })
  }

  return (
    <div>
      <p>{anecdotes[selected]}</p>
      <p>has {voteCount[selected]} votes</p>
      <Button onClick={() => handleVote(selected)} text="vote" />
      <Button onClick={() => setSelected(Math.floor(Math.random() * anecdotes.length))} text="next anecdote" />
      <MostVoted voteCount={voteCount} anecdotes={anecdotes} />
    </div>
  )
}

export default App