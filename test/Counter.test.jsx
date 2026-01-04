import { render, screen, fireEvent } from '@testing-library/react'
import Counter from '../src/components/Counter'

describe('Counter Component', () => {
  test('muestra el contador en 0 inicialmente', () => {
    render(<Counter />)
    expect(screen.getByTestId('count-display')).toHaveTextContent('0')
  })

  test('incrementa el contador al hacer click en Adelante', () => {
    render(<Counter />)
    fireEvent.click(screen.getByTestId('increment-btn'))
    expect(screen.getByTestId('count-display')).toHaveTextContent('1')
  })

  test('decrementa el contador al hacer click en Atrás', () => {
    render(<Counter />)
    fireEvent.click(screen.getByTestId('decrement-btn'))
    expect(screen.getByTestId('count-display')).toHaveTextContent('-1')
  })

  test('reinicia el contador a 0', () => {
    render(<Counter />)
    fireEvent.click(screen.getByTestId('increment-btn'))
    fireEvent.click(screen.getByTestId('increment-btn'))
    fireEvent.click(screen.getByTestId('reset-btn'))
    expect(screen.getByTestId('count-display')).toHaveTextContent('0')
  })
})
