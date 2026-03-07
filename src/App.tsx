import { useState } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState<string | null>(null)
  const [operation, setOperation] = useState<string | null>(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit)
      setWaitingForOperand(false)
    } else {
      setDisplay(display === '0' ? digit : display + digit)
    }
  }

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const clearEntry = () => {
    setDisplay('0')
  }

  const handleSum = () => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(String(inputValue))
    } else if (operation === '+') {
      const currentValue = parseFloat(previousValue)
      const newValue = currentValue + inputValue
      setDisplay(String(newValue))
      setPreviousValue(String(newValue))
    }

    setWaitingForOperand(true)
    setOperation('+')
  }

  const handleEquals = () => {
    if (operation === '+' && previousValue !== null) {
      const currentValue = parseFloat(previousValue)
      const inputValue = parseFloat(display)
      const result = currentValue + inputValue
      setDisplay(String(result))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForOperand(true)
    }
  }

  const handleButton = (value: string) => {
    // Funcionalidad pendiente para implementar en otra rama
    console.log(`Botón presionado: ${value}`)
  }

  return (
    <div className="calculator">
      <div className="calculator-display">
        {display}
      </div>
      <div className="calculator-buttons">
        <button className="button function" onClick={clear}>C</button>
        <button className="button function" onClick={clearEntry}>CE</button>
        <button className="button function" onClick={() => handleButton('+/-')}>+/-</button>
        <button className="button operator" onClick={() => handleButton('÷')}>÷</button>
        
        <button className="button" onClick={() => inputDigit('7')}>7</button>
        <button className="button" onClick={() => inputDigit('8')}>8</button>
        <button className="button" onClick={() => inputDigit('9')}>9</button>
        <button className="button operator" onClick={() => handleButton('×')}>×</button>
        
        <button className="button" onClick={() => inputDigit('4')}>4</button>
        <button className="button" onClick={() => inputDigit('5')}>5</button>
        <button className="button" onClick={() => inputDigit('6')}>6</button>
        <button className="button operator" onClick={() => handleButton('-')}>-</button>
        
        <button className="button" onClick={() => inputDigit('1')}>1</button>
        <button className="button" onClick={() => inputDigit('2')}>2</button>
        <button className="button" onClick={() => inputDigit('3')}>3</button>
        <button className="button operator" onClick={handleSum}>+</button>
        
        <button className="button zero" onClick={() => inputDigit('0')}>0</button>
        <button className="button" onClick={inputDecimal}>.</button>
        <button className="button operator" onClick={handleEquals}>=</button>
      </div>
    </div>
  )
}

export default App
