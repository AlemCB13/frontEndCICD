import { useState } from 'react'

/**
 * Componente Toggle - Botones que cambian de estado
 */
function Toggle() {
  const [isActive, setIsActive] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className={`rounded-lg shadow-lg p-6 w-full max-w-md transition-colors ${
      darkMode ? 'bg-gray-800' : 'bg-white'
    }`}>
      <h2 className={`text-2xl font-bold mb-4 text-center ${
        darkMode ? 'text-white' : 'text-gray-800'
      }`}>
        Botones Toggle
      </h2>

      <div className="space-y-6">
        {/* Toggle de Estado */}
        <div className="text-center">
          <p className={`mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Estado del botón:
          </p>
          <button
            onClick={() => setIsActive(!isActive)}
            data-testid="toggle-btn"
            className={`font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 ${
              isActive
                ? 'bg-green-500 hover:bg-green-600 text-white'
                : 'bg-red-500 hover:bg-red-600 text-white'
            }`}
          >
            {isActive ? '✓ Activo' : '✗ Inactivo'}
          </button>
          <p
            data-testid="toggle-status"
            className={`mt-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
          >
            El estado actual es: <strong>{isActive ? 'Activo' : 'Inactivo'}</strong>
          </p>
        </div>

        {/* Toggle de Modo Oscuro */}
        <div className="text-center border-t pt-6">
          <p className={`mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Modo de visualización:
          </p>
          <button
            onClick={() => setDarkMode(!darkMode)}
            data-testid="dark-mode-btn"
            className={`font-bold py-3 px-6 rounded-lg transition-all ${
              darkMode
                ? 'bg-yellow-400 hover:bg-yellow-500 text-gray-800'
                : 'bg-gray-800 hover:bg-gray-900 text-white'
            }`}
          >
            {darkMode ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Toggle
