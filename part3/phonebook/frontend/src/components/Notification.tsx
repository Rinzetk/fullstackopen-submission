const Notification = ({ message, type }: { message: string | null; type: 'hide' | 'error' | 'success' }) => {
  if (message === null) {
    return null
  }

  return (
    <div className={`notification-${type}`}>
      {message}
    </div>
  )
}

export default Notification