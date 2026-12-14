import { useState } from 'react'
import Button from '../library/Buttons/Button'

const App = () => {
  const [value, setValue] = useState(10)

  const setToValue = (newValue: number) => {
    console.log('value now', newValue)
    setValue(newValue)
  }

  return (
    <div>
      {value}
      <Button onClick={() => setToValue(1000)} text="thousand" />
      <Button onClick={() => setToValue(0)} text="reset" />
      <Button onClick={() => setToValue(value + 1)} text="increment" />    
    </div>
  )
}
export default App