const display = document.getElementById('display');
const calculator = document.getElementById('calculator');

let firstOperand = null;
let currentOperator = null;
let waitForSecondOperand = false;
let memoryValue = 0;

// --- Core Input Handlers ---

function inputDigit(digit) {
if (waitForSecondOperand === true) {
display.value = digit;
waitForSecondOperand = false;
} else {
if (display.value.length < 15) {
display.value = display.value === '0' ? digit : display.value + digit;
}
}
}

function inputDecimal(dot) {
if (!display.value.includes(dot)) {
display.value += dot;
}
}

function handleOperator(nextOperator) {
const inputValue = parseFloat(display.value);

if (firstOperand === null) {
firstOperand = inputValue;
} else if (currentOperator) {
const result = calculate(firstOperand, inputValue, currentOperator);

display.value = String(result).substring(0, 15);
firstOperand = result;
}

waitForSecondOperand = true;
currentOperator = nextOperator;
}

// --- Special Functions ---

function applySpecialAction(action) {
let currentValue = parseFloat(display.value);

switch (action) {
case 'sign_change':
display.value = String(currentValue * -1);
break;

case 'percent':
display.value = String(currentValue / 100);
break;

case 'backspace':
display.value = display.value.slice(0, -1);
if (display.value === '' || display.value === '-') {
display.value = '0';
}
break;

case 'memory_add':
memoryValue += currentValue;
break;

case 'memory_subtract':
memoryValue -= currentValue;
break;

case 'memory_recall':
display.value = String(memoryValue);
waitForSecondOperand = true;
break;

case 'memory_clear':
memoryValue = 0;
break;

case 'all_clear': // AC button
resetCalculator();
break;
}
}

// --- Calculation Function ---
function calculate(num1, num2, operator) {
switch (operator) {
case 'add': return num1 + num2;
case 'subtract': return num1 - num2;
case 'multiply': return num1 * num2;
case 'divide':
if (num2 === 0) {
return 'Error';
}
return num1 / num2;
default: return num2;
}
}

// --- Reset/Clear Function ---
function resetCalculator() {
display.value = '0';
firstOperand = null;
currentOperator = null;
waitForSecondOperand = false;
}

// --- Event Listener ---
calculator.addEventListener('click', (event) => {
if (!event.target.matches('button')) {
return;
}

const target = event.target;

if (target.dataset.number) {
inputDigit(target.dataset.number);
} else if (target.classList.contains('operator')) {
handleOperator(target.dataset.action);
} else if (target.dataset.action === 'equals') {
handleOperator(currentOperator);
currentOperator = null;
} else if (target.dataset.action) {
applySpecialAction(target.dataset.action);
}
});