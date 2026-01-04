import { render, screen, fireEvent } from '@testing-library/react'
import Toggle from '../src/components/Toggle'

describe('Toggle Component', () => {
  test('estado inicial es Inactivo', () => {
    render(<Toggle />)
    expect(screen.getByTestId('toggle-status')).toHaveTextContent('Inactivo')
  })

  test('cambia de Inactivo a Activo al hacer click', () => {
    render(<Toggle />)
    fireEvent.click(screen.getByTestId('toggle-btn'))
    expect(screen.getByTestId('toggle-status')).toHaveTextContent('Activo')
  })

  test('cambia de Activo a Inactivo al hacer click nuevamente', () => {
    render(<Toggle />)
    fireEvent.click(screen.getByTestId('toggle-btn'))
    fireEvent.click(screen.getByTestId('toggle-btn'))
    expect(screen.getByTestId('toggle-status')).toHaveTextContent('Inactivo')
  })

  test('botón de modo oscuro funciona', () => {
    render(<Toggle />)
    expect(screen.getByTestId('dark-mode-btn')).toHaveTextContent('Modo Oscuro')
    fireEvent.click(screen.getByTestId('dark-mode-btn'))
    expect(screen.getByTestId('dark-mode-btn')).toHaveTextContent('Modo Claro')
  })
})
