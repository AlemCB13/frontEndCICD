import { useState } from 'react'

const pages = [
  {
    id: 1,
    title: 'Bienvenido',
    content: 'Esta es la primera página de nuestra aplicación de demostración.',
    color: 'bg-blue-100',
  },
  {
    id: 2,
    title: 'Características',
    content: 'Esta aplicación está diseñada para probar GitHub Actions y CI/CD.',
    color: 'bg-green-100',
  },
  {
    id: 3,
    title: 'Testing',
    content: 'Usamos Jest para las pruebas unitarias y de integración.',
    color: 'bg-yellow-100',
  },
  {
    id: 4,
    title: 'Despliegue',
    content: 'El despliegue automático se realiza con Vercel.',
    color: 'bg-purple-100',
  },
]

/**
 * Componente Navigator - Navegación entre páginas con botones Adelante/Atrás
 */
function Navigator() {
  const [currentPage, setCurrentPage] = useState(0)

  const goNext = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(prev => prev + 1)
    }
  }

  const goPrev = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1)
    }
  }

  const goToPage = (index) => {
    setCurrentPage(index)
  }

  const page = pages[currentPage]

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Navegador de Páginas
      </h2>

      {/* Indicadores de página */}
      <div className="flex justify-center gap-2 mb-4">
        {pages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToPage(index)}
            data-testid={`page-indicator-${index}`}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentPage
                ? 'bg-blue-500'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      {/* Contenido de la página */}
      <div
        data-testid="page-content"
        className={`${page.color} rounded-lg p-6 mb-4 min-h-[150px]`}
      >
        <h3
          data-testid="page-title"
          className="text-xl font-bold text-gray-800 mb-2"
        >
          {page.title}
        </h3>
        <p data-testid="page-text" className="text-gray-700">
          {page.content}
        </p>
      </div>

      {/* Número de página */}
      <p
        data-testid="page-number"
        className="text-center text-gray-600 mb-4"
      >
        Página {currentPage + 1} de {pages.length}
      </p>

      {/* Botones de navegación */}
      <div className="flex gap-4">
        <button
          onClick={goPrev}
          disabled={currentPage === 0}
          data-testid="prev-btn"
          className={`flex-1 font-bold py-2 px-4 rounded-lg transition-colors ${
            currentPage === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          ← Atrás
        </button>
        <button
          onClick={goNext}
          disabled={currentPage === pages.length - 1}
          data-testid="next-btn"
          className={`flex-1 font-bold py-2 px-4 rounded-lg transition-colors ${
            currentPage === pages.length - 1
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          Adelante →
        </button>
      </div>
    </div>
  )
}

export default Navigator
