import { useEffect, useRef, useState } from "react"

enum Operator {
    add = '+',
    subtract = '-',
    multiply = 'x',
    divide = '÷'
}

export const useCalculator = () => {
    const [formula, setFormula] = useState('')
    const [number, setNumber] = useState('0')
    const [previousNumber, setPreviousNumber] = useState('0')

    const lastOperation = useRef<Operator>()

    // Generar la formula matematica en el subresult cada que cambie el numero
    useEffect(() => {
        if (lastOperation.current) {
            const firstFormulaPath = formula.split(' ').at(0)
            setFormula(`${firstFormulaPath} ${lastOperation.current} ${number}`)
        } else {
            setFormula(number)
        }
    }, [number])

    // Agregar el subresult tambien en el previousResult cada que se calcule la formula
    useEffect(() => {
        const subResult = calculateSubResult()
        setPreviousNumber(`${subResult}`)
    }, [formula])

    const buildNumber = (numberString : string) => {
        // Evitar poner mas de 1 punto
        if (number.includes('.') && numberString === '.') return
        
        // Validar numero 0
        if (number.startsWith('0') || number.startsWith('-0')) {
            // Evaluar solo 1 punto decimal
            if (numberString === '.') {
                return setNumber(number + numberString)
            }

            // Evaluar si es otro cero y no hay punto
            if (numberString === '0' && number.includes('.')) {
                return setNumber(number + numberString)
            }

            // Evaluar si es diferente de cero, no hay punto y es el primer numero
            if (numberString !== '0' && !number.includes('.')) {
                return setNumber(numberString)
            }

            // Evitar 000000.00
            if (numberString === '0' && !number.includes('.')) {
                return
            }

            return setNumber(number + numberString)
        }
        setNumber(number + numberString)
    }

    const clean = () => {
        setNumber('0')
        setPreviousNumber('0')
        setFormula('')
        lastOperation.current = undefined
    }

    const deleteOperation = () => {
        let currentSign = ''
        let temporalNumber = number

        if (number.includes('-')) {
            currentSign = '-'
            temporalNumber = number.substring(1) // -88 -> -8
        }

        if (temporalNumber.length > 1) {
            return setNumber(currentSign + temporalNumber.slice(0, -1))
        }

        setNumber('0')
    }

    const toogleSign = () => {
        if (number.includes('-')) {
            return setNumber(number.replace('-', ''))
        }

        setNumber('-' + number)
    }

    const setLastNumber = () => {
        calculateResult()

        if (number.endsWith('.')) {
            setPreviousNumber(number.slice(0, -1))
        } else {
            setPreviousNumber(number)
        }

        setNumber('0')
    }

    const divideOperation = () => {
        setLastNumber()
        lastOperation.current = Operator.divide
    }

    const multiplyOperation = () => {
        setLastNumber()
        lastOperation.current = Operator.multiply
    }

    const subtractOperation = () => {
        setLastNumber()
        lastOperation.current = Operator.subtract
    }

    const addOperation = () => {
        setLastNumber()
        lastOperation.current = Operator.add
    }

    const calculateResult = () => {
        const result = calculateSubResult()
        setFormula(`${result}`)
        lastOperation.current = undefined
        setPreviousNumber('0')
    }

    const calculateSubResult = () : number => {
        const [firstValue, operation, secondValue] = formula.split(' ')
        const num1 = Number(firstValue)
        const num2 = Number(secondValue)

        if (isNaN(num2)) return num1

        switch(operation) {
            case Operator.add:
                return num1 + num2

            case Operator.subtract:
                return num1 - num2

            case Operator.multiply:
                return num1 * num2

            case Operator.divide:
                return num1 / num2

            default:
                throw new Error('Operation not implemented')
        }
    }


    return {
        // Properties
        number,
        previousNumber,
        formula,

        // Methods
        buildNumber,
        toogleSign,
        clean,
        deleteOperation,
        divideOperation,
        multiplyOperation,
        subtractOperation,
        addOperation,
        calculateResult
    }
}