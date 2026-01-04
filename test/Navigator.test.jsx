import { render, screen, fireEvent } from '@testing-library/react'
import Navigator from '../src/components/Navigator'

describe('Navigator Component', () => {
  test('muestra la primera página inicialmente', () => {
    render(<Navigator />)
    expect(screen.getByTestId('page-title')).toHaveTextContent('Bienvenido')
    expect(screen.getByTestId('page-number')).toHaveTextContent('Página 1 de 4')
  })

  test('navega a la siguiente página con botón Adelante', () => {
    render(<Navigator />)
    fireEvent.click(screen.getByTestId('next-btn'))
    expect(screen.getByTestId('page-title')).toHaveTextContent('Características')
  })

  test('navega a la página anterior con botón Atrás', () => {
    render(<Navigator />)
    fireEvent.click(screen.getByTestId('next-btn'))
    fireEvent.click(screen.getByTestId('prev-btn'))
    expect(screen.getByTestId('page-title')).toHaveTextContent('Bienvenido')
  })

  test('botón Atrás está deshabilitado en la primera página', () => {
    render(<Navigator />)
    expect(screen.getByTestId('prev-btn')).toBeDisabled()
  })
})
