import { useState } from 'react'

/**
 * Componente Contador - Permite incrementar y decrementar un valor
 */
function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => setCount(prev => prev + 1)
  const decrement = () => setCount(prev => prev - 1)
  const reset = () => setCount(0)

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Contador
      </h2>
      <div className="flex items-center justify-center gap-4 mb-4">
        <button
          onClick={decrement}
          data-testid="decrement-btn"
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          - Atrás
        </button>
        <span
          data-testid="count-display"
          className="text-4xl font-bold text-gray-800 min-w-[80px] text-center"
        >
          {count}
        </span>
        <button
          onClick={increment}
          data-testid="increment-btn"
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Adelante +
        </button>
      </div>
      <button
        onClick={reset}
        data-testid="reset-btn"
        className="w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
      >
        Reiniciar
      </button>
    </div>
  )
}

export default Counter
