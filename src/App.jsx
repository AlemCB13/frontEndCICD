import Counter from './components/Counter'
import Calculator from './components/Calculator'
import Navigator from './components/Navigator'
import Toggle from './components/Toggle'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🚀 Frontend CI/CD Demo
          </h1>
          <p className="text-gray-600 text-lg">
            Aplicación de React para probar GitHub Actions y Vercel
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <span className="bg-blue-500 text-white text-sm px-3 py-1 rounded-full">
              React
            </span>
            <span className="bg-cyan-500 text-white text-sm px-3 py-1 rounded-full">
              Tailwind CSS
            </span>
            <span className="bg-green-500 text-white text-sm px-3 py-1 rounded-full">
              Jest
            </span>
            <span className="bg-purple-500 text-white text-sm px-3 py-1 rounded-full">
              GitHub Actions
            </span>
          </div>
        </header>

        {/* Grid de componentes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
          <Counter />
          <Calculator />
          <Navigator />
          <Toggle />
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>
            Creado para demostrar CI/CD con GitHub Actions y Vercel
          </p>
          <p className="mt-1">
            Los tests se ejecutan automáticamente en cada Pull Request
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
