import { render, screen } from '@testing-library/react'
import App from '../src/App'

describe('App Component', () => {
  test('renderiza el título principal', () => {
    render(<App />)
    expect(screen.getByText('🚀 Frontend CI/CD Demo')).toBeInTheDocument()
  })

  test('renderiza todos los componentes', () => {
    render(<App />)
    expect(screen.getByText('Contador')).toBeInTheDocument()
    expect(screen.getByText('Calculadora Simple')).toBeInTheDocument()
    expect(screen.getByText('Navegador de Páginas')).toBeInTheDocument()
    expect(screen.getByText('Botones Toggle')).toBeInTheDocument()
  })

  test('renderiza los badges de tecnologías', () => {
    render(<App />)
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('Jest')).toBeInTheDocument()
  })
})
