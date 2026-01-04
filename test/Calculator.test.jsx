import { render, screen, fireEvent } from '@testing-library/react'
import Calculator from '../src/components/Calculator'
import { sumar, restar, multiplicar } from '../src/utils/math'

// Tests para las funciones matemáticas
describe('Funciones Matemáticas', () => {
  test('sumar: 2 + 3 = 5', () => {
    expect(sumar(2, 3)).toBe(5)
  })

  test('restar: 10 - 4 = 6', () => {
    expect(restar(10, 4)).toBe(6)
  })

  test('multiplicar: 5 x 3 = 15', () => {
    expect(multiplicar(5, 3)).toBe(15)
  })
})

// Tests para el componente Calculator
describe('Calculator Component', () => {
  test('renderiza los inputs y botones', () => {
    render(<Calculator />)
    expect(screen.getByTestId('input-num1')).toBeInTheDocument()
    expect(screen.getByTestId('input-num2')).toBeInTheDocument()
    expect(screen.getByTestId('sum-btn')).toBeInTheDocument()
  })

  test('muestra resultado al sumar 5 + 3 = 8', () => {
    render(<Calculator />)
    fireEvent.change(screen.getByTestId('input-num1'), { target: { value: '5' } })
    fireEvent.change(screen.getByTestId('input-num2'), { target: { value: '3' } })
    fireEvent.click(screen.getByTestId('sum-btn'))
    expect(screen.getByTestId('result-display')).toHaveTextContent('8')
  })

  test('limpia los campos al presionar Limpiar', () => {
    render(<Calculator />)
    fireEvent.change(screen.getByTestId('input-num1'), { target: { value: '5' } })
    fireEvent.click(screen.getByTestId('clear-btn'))
    expect(screen.getByTestId('input-num1')).toHaveValue(null)
  })
})
