import { useState } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')

  const inputDigit = (digit: string) => {
    setDisplay(display === '0' ? digit : display + digit)
  }

  const inputDecimal = () => {
    if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const clear = () => {
    setDisplay('0')
  }

  const clearEntry = () => {
    setDisplay('0')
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
        <button className="button operator" onClick={() => handleButton('+')}>+</button>
        
        <button className="button zero" onClick={() => inputDigit('0')}>0</button>
        <button className="button" onClick={inputDecimal}>.</button>
        <button className="button operator" onClick={() => handleButton('=')}>=</button>
      </div>
    </div>
  )
}

export default App
