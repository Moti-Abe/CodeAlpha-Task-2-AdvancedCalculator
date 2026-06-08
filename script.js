let firstOperand = ''
let secondOperand = ''
let currentOperation = null
let shouldResetScreen = false

const numberButtons = document.querySelectorAll('[data-number]')
const operatorButtons = document.querySelectorAll('[data-operator]')
const unaryButtons = document.querySelectorAll('[data-unary]')
const constantButtons = document.querySelectorAll('[data-constant]')
const equalsButton = document.getElementById('equalsBtn')
const clearButton = document.getElementById('clearBtn')
const deleteButton = document.getElementById('deleteBtn')
const pointButton = document.getElementById('pointBtn')
const lastOperationScreen = document.getElementById('lastOperationScreen')
const currentOperationScreen = document.getElementById('currentOperationScreen')

window.addEventListener('keydown', handleKeyboardInput)
equalsButton.addEventListener('click', evaluate)
clearButton.addEventListener('click', clear)
deleteButton.addEventListener('click', deleteNumber)
pointButton.addEventListener('click', appendPoint)

numberButtons.forEach((button) =>
  button.addEventListener('click', () => appendNumber(button.textContent))
)

operatorButtons.forEach((button) =>
  button.addEventListener('click', () => setOperation(button.getAttribute('data-operator') || button.textContent))
)

unaryButtons.forEach((button) =>
  button.addEventListener('click', () => applyUnaryOperator(button.getAttribute('data-unary')))
)

constantButtons.forEach((button) =>
  button.addEventListener('click', () => setConstant(button.getAttribute('data-constant')))
)

function appendNumber(number) {
  if (currentOperationScreen.textContent === '0' || shouldResetScreen)
    resetScreen()
  currentOperationScreen.textContent += number
}

function resetScreen() {
  currentOperationScreen.textContent = ''
  shouldResetScreen = false
}

function clear() {
  currentOperationScreen.textContent = '0'
  lastOperationScreen.textContent = ''
  firstOperand = ''
  secondOperand = ''
  currentOperation = null
}

function appendPoint() {
  if (shouldResetScreen) resetScreen()
  if (currentOperationScreen.textContent === '')
    currentOperationScreen.textContent = '0'
  if (currentOperationScreen.textContent.includes('.')) return
  currentOperationScreen.textContent += '.'
}

function deleteNumber() {
  currentOperationScreen.textContent = currentOperationScreen.textContent
    .toString()
    .slice(0, -1)
}

function setOperation(operator) {
  if (currentOperation !== null) evaluate()
  firstOperand = currentOperationScreen.textContent
  currentOperation = operator
  lastOperationScreen.textContent = `${firstOperand} ${currentOperation}`
  shouldResetScreen = true
}

function applyUnaryOperator(operator) {
  let value = Number(currentOperationScreen.textContent)
  let result
  switch (operator) {
    case 'sin':
      result = Math.sin(value * Math.PI / 180)
      break
    case 'cos':
      result = Math.cos(value * Math.PI / 180)
      break
    case 'tan':
      result = Math.tan(value * Math.PI / 180)
      break
    case 'log':
      result = Math.log10(value)
      break
    case 'ln':
      result = Math.log(value)
      break
    case 'sqrt':
      result = Math.sqrt(value)
      break
    case 'sqr':
      result = Math.pow(value, 2)
      break
    case 'factorial':
      result = factorial(value)
      break
    case 'reciprocal':
      result = 1 / value
      break
    case 'abs':
      result = Math.abs(value)
      break
    default:
      return
  }
  currentOperationScreen.textContent = roundResult(result)
  lastOperationScreen.textContent = `${operator}(${value}) =`
  shouldResetScreen = true
}

function setConstant(constant) {
  if (constant === 'PI') currentOperationScreen.textContent = Math.PI
  if (constant === 'E') currentOperationScreen.textContent = Math.E
  shouldResetScreen = true
}

function factorial(n) {
  if (n < 0) return 'Error'
  if (n === 0) return 1
  let res = 1
  for (let i = 2; i <= n; i++) res *= i
  return res
}

function evaluate() {
  if (currentOperation === null || shouldResetScreen) return
  if (currentOperation === '÷' && currentOperationScreen.textContent === '0') {
    alert("You can't divide by 0!")
    return
  }
  secondOperand = currentOperationScreen.textContent
  currentOperationScreen.textContent = roundResult(
    operate(currentOperation, firstOperand, secondOperand)
  )
  lastOperationScreen.textContent = `${firstOperand} ${currentOperation} ${secondOperand} =`
  currentOperation = null
}

function roundResult(number) {
  return Math.round(number * 1000) / 1000
}

function handleKeyboardInput(e) {
  if (e.key >= 0 && e.key <= 9) appendNumber(e.key)
  if (e.key === '.') appendPoint()
  if (e.key === '=' || e.key === 'Enter') evaluate()
  if (e.key === 'Backspace') deleteNumber()
  if (e.key === 'Escape') clear()
  if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/' || e.key === '^' || e.key === '%')
    setOperation(convertOperator(e.key))
}

function convertOperator(keyboardOperator) {
  if (keyboardOperator === '/') return '÷'
  if (keyboardOperator === '*') return '×'
  if (keyboardOperator === '-') return '−'
  if (keyboardOperator === '+') return '+'
  if (keyboardOperator === '^') return '^'
  if (keyboardOperator === '%') return '%'
}

function add(a, b) {
  return a + b
}

function substract(a, b) {
  return a - b
}

function multiply(a, b) {
  return a * b
}

function divide(a, b) {
  return a / b
}

function operate(operator, a, b) {
  a = Number(a)
  b = Number(b)
  switch (operator) {
    case '+':
      return add(a, b)
    case '−':
      return substract(a, b)
    case '×':
      return multiply(a, b)
    case '÷':
      if (b === 0) return null
      else return divide(a, b)
    case '^':
      return Math.pow(a, b)
    case '%':
      return a % b
    default:
      return null
  }
}

// THEME TOGGLE logic
const themeToggle = document.getElementById('themeToggle')
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme')
  if (document.body.classList.contains('dark-theme')) {
    localStorage.setItem('theme', 'dark')
  } else {
    localStorage.setItem('theme', 'light')
  }
})

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-theme')
}
