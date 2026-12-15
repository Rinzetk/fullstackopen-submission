const Note = ({ note }: { note: { content: string, id: number } }) => {
  return (
    <li>{note.content}</li>
  )
}

const App = ({ notes }: { notes: { content: string, id: number }[] }) => {
  return (
    <div>
      <h1>Notes</h1>
      <ul>
        {notes.map(note => 
          <Note key={note.id} note={note} />
        )}
      </ul>
    </div>
  )
}

export default App