import { useState } from 'react'
import { sumar, restar, multiplicar } from '../utils/math'

/**
 * Componente Calculadora - Realiza operaciones matemáticas simples
 */
function Calculator() {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [result, setResult] = useState(null)
  const [operation, setOperation] = useState('')

  const handleSum = () => {
    const res = sumar(num1, num2)
    setResult(res)
    setOperation('suma')
  }

  const handleSubtract = () => {
    const res = restar(num1, num2)
    setResult(res)
    setOperation('resta')
  }

  const handleMultiply = () => {
    const res = multiplicar(num1, num2)
    setResult(res)
    setOperation('multiplicación')
  }

  const handleClear = () => {
    setNum1('')
    setNum2('')
    setResult(null)
    setOperation('')
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Calculadora Simple
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Primer número:
          </label>
          <input
            type="number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            data-testid="input-num1"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ingresa un número"
          />
        </div>
        
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Segundo número:
          </label>
          <input
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            data-testid="input-num2"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ingresa un número"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={handleSum}
            data-testid="sum-btn"
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition-colors"
          >
            Sumar
          </button>
          <button
            onClick={handleSubtract}
            data-testid="subtract-btn"
            className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded transition-colors"
          >
            Restar
          </button>
          <button
            onClick={handleMultiply}
            data-testid="multiply-btn"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded transition-colors"
          >
            Multiplicar
          </button>
        </div>

        <button
          onClick={handleClear}
          data-testid="clear-btn"
          className="w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          Limpiar
        </button>

        {result !== null && (
          <div
            data-testid="result-display"
            className="mt-4 p-4 bg-green-100 border border-green-400 rounded-lg text-center"
          >
            <p className="text-gray-700">
              Resultado de la <span className="font-bold">{operation}</span>:
            </p>
            <p className="text-3xl font-bold text-green-700">{result}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Calculator
